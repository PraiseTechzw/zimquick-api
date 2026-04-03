import { and, count, gte, isNotNull, sql } from "drizzle-orm";
import { db } from "../../db";
import { bundles, telemetryEvents, transactionIntents, users } from "../../db/schema";

export const AdminService = {
  dashboardSummary: async () => {
    const [userCount] = await db.select({ total: count() }).from(users);
    const [intentCount] = await db.select({ total: count() }).from(transactionIntents);
    const [bundleCount] = await db.select({ total: count() }).from(bundles);
    const [telemetryCount] = await db.select({ total: count() }).from(telemetryEvents);

    return {
      users: userCount?.total ?? 0,
      transactionIntents: intentCount?.total ?? 0,
      bundles: bundleCount?.total ?? 0,
      telemetryEvents: telemetryCount?.total ?? 0
    };
  },

  transactionVolumeSummary: async () => {
    return db
      .select({
        operationType: transactionIntents.operationType,
        total: count(),
        totalAmount: sql<string>`coalesce(sum(${transactionIntents.amount}), 0)`
      })
      .from(transactionIntents)
      .groupBy(transactionIntents.operationType);
  },

  failureRateSummary: async () => {
    const [totals] = await db.select({ total: count() }).from(transactionIntents);
    const [failures] = await db
      .select({ total: count() })
      .from(transactionIntents)
      .where(sql`${transactionIntents.status} in ('failed','timeout','cancelled')`);

    const total = Number(totals?.total ?? 0);
    const failed = Number(failures?.total ?? 0);
    const rate = total > 0 ? (failed / total) * 100 : 0;

    return { total, failed, failureRatePercent: Number(rate.toFixed(2)) };
  },

  topOperators: async () => {
    return db
      .select({ operator: transactionIntents.operator, total: count() })
      .from(transactionIntents)
      .groupBy(transactionIntents.operator)
      .orderBy(sql`count(*) desc`)
      .limit(10);
  },

  commonFailureReasons: async () => {
    return db
      .select({ reason: transactionIntents.failureReason, total: count() })
      .from(transactionIntents)
      .where(isNotNull(transactionIntents.failureReason))
      .groupBy(transactionIntents.failureReason)
      .orderBy(sql`count(*) desc`)
      .limit(10);
  },

  bundleUsageStats: async () => {
    return db
      .select({ bundleId: transactionIntents.bundleId, total: count() })
      .from(transactionIntents)
      .where(isNotNull(transactionIntents.bundleId))
      .groupBy(transactionIntents.bundleId)
      .orderBy(sql`count(*) desc`)
      .limit(20);
  },

  activeUsers: async () => {
    const now = new Date();
    const seven = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirty = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [last7] = await db.select({ total: count() }).from(users).where(gte(users.lastLoginAt, seven));
    const [last30] = await db.select({ total: count() }).from(users).where(gte(users.lastLoginAt, thirty));

    return {
      last7Days: last7?.total ?? 0,
      last30Days: last30?.total ?? 0
    };
  }
};
