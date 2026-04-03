import cron from "node-cron";
import { logger } from "../config/logger";
import { db } from "../db";
import { and, eq, lt, sql } from "drizzle-orm";
import { refreshTokens, telemetryEvents, transactionIntents } from "../db/schema";

export const startJobs = (): void => {
  cron.schedule("0 */6 * * *", async () => {
    const now = new Date();
    const deleted = await db.delete(refreshTokens).where(and(lt(refreshTokens.expiresAt, now), sql`${refreshTokens.revokedAt} is not null`)).returning();
    logger.info({ deleted: deleted.length }, "Expired refresh token cleanup complete");
  });

  cron.schedule("*/10 * * * *", async () => {
    const threshold = new Date(Date.now() - 15 * 60 * 1000);
    const updated = await db
      .update(transactionIntents)
      .set({ status: "timeout", failureReason: "Auto-timeout by maintenance job", completedAt: new Date() })
      .where(and(eq(transactionIntents.status, "pending"), lt(transactionIntents.initiatedAt, threshold)))
      .returning();

    logger.info({ updated: updated.length }, "Timed out long-pending transaction intents");
  });

  cron.schedule("0 0 * * *", async () => {
    const rows = await db
      .select({ eventType: telemetryEvents.eventType, severity: telemetryEvents.severity, total: sql<number>`count(*)` })
      .from(telemetryEvents)
      .where(lt(telemetryEvents.createdAt, new Date()))
      .groupBy(telemetryEvents.eventType, telemetryEvents.severity);

    logger.info({ rows }, "Daily telemetry summary generated");
  });

  logger.info("Cron jobs started");
};
