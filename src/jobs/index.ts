import cron from "node-cron";
import { sql } from "drizzle-orm";
import { logger } from "../config/logger";
import { db } from "../db";
import { and, eq, lt } from "drizzle-orm";
import { refreshTokens, telemetryEvents, transactionIntents } from "../db/schema";

const safeJob = (name: string, job: () => Promise<void>): void => {
  void job().catch((err) => logger.error({ err, name }, "Scheduled job failed"));
};

const requiredTables = ["refresh_tokens", "transaction_intents", "telemetry_events"];

const maintenanceTablesExist = async (): Promise<boolean> => {
  const [{ exists }] = await db.execute<{ exists: boolean }>(sql`
    select not exists (
      select 1
      from information_schema.tables
      where table_schema = 'public'
        and table_name = any(${requiredTables})
      group by table_name
      having count(*) = 0
    ) as exists
  `);

  return Boolean(exists);
};

export const startJobs = (): void => {
  cron.schedule("0 */6 * * *", async () => {
    safeJob("refresh-token-cleanup", async () => {
      if (!(await maintenanceTablesExist())) {
        logger.warn("Skipping refresh token cleanup until migrations have been applied");
        return;
      }

      const now = new Date();
      const deleted = await db.delete(refreshTokens).where(and(lt(refreshTokens.expiresAt, now), sql`${refreshTokens.revokedAt} is not null`)).returning();
      logger.info({ deleted: deleted.length }, "Expired refresh token cleanup complete");
    });
  });

  cron.schedule("*/10 * * * *", async () => {
    safeJob("transaction-timeout", async () => {
      if (!(await maintenanceTablesExist())) {
        logger.warn("Skipping transaction timeout job until migrations have been applied");
        return;
      }

      const threshold = new Date(Date.now() - 15 * 60 * 1000);
      const updated = await db
        .update(transactionIntents)
        .set({ status: "timeout", failureReason: "Auto-timeout by maintenance job", completedAt: new Date() })
        .where(and(eq(transactionIntents.status, "pending"), lt(transactionIntents.initiatedAt, threshold)))
        .returning();

      logger.info({ updated: updated.length }, "Timed out long-pending transaction intents");
    });
  });

  cron.schedule("0 0 * * *", async () => {
    safeJob("telemetry-summary", async () => {
      if (!(await maintenanceTablesExist())) {
        logger.warn("Skipping telemetry summary job until migrations have been applied");
        return;
      }

      const rows = await db
        .select({ eventType: telemetryEvents.eventType, severity: telemetryEvents.severity, total: sql<number>`count(*)` })
        .from(telemetryEvents)
        .where(lt(telemetryEvents.createdAt, new Date()))
        .groupBy(telemetryEvents.eventType, telemetryEvents.severity);

      logger.info({ rows }, "Daily telemetry summary generated");
    });
  });

  logger.info("Cron jobs started");
};
