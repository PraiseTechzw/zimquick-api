"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.AdminService = {
    dashboardSummary: async () => {
        const [userCount] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.users);
        const [intentCount] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.transactionIntents);
        const [bundleCount] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.bundles);
        const [telemetryCount] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.telemetryEvents);
        return {
            users: userCount?.total ?? 0,
            transactionIntents: intentCount?.total ?? 0,
            bundles: bundleCount?.total ?? 0,
            telemetryEvents: telemetryCount?.total ?? 0
        };
    },
    transactionVolumeSummary: async () => {
        return db_1.db
            .select({
            operationType: schema_1.transactionIntents.operationType,
            total: (0, drizzle_orm_1.count)(),
            totalAmount: (0, drizzle_orm_1.sql) `coalesce(sum(${schema_1.transactionIntents.amount}), 0)`
        })
            .from(schema_1.transactionIntents)
            .groupBy(schema_1.transactionIntents.operationType);
    },
    failureRateSummary: async () => {
        const [totals] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.transactionIntents);
        const [failures] = await db_1.db
            .select({ total: (0, drizzle_orm_1.count)() })
            .from(schema_1.transactionIntents)
            .where((0, drizzle_orm_1.sql) `${schema_1.transactionIntents.status} in ('failed','timeout','cancelled')`);
        const total = Number(totals?.total ?? 0);
        const failed = Number(failures?.total ?? 0);
        const rate = total > 0 ? (failed / total) * 100 : 0;
        return { total, failed, failureRatePercent: Number(rate.toFixed(2)) };
    },
    topOperators: async () => {
        return db_1.db
            .select({ operator: schema_1.transactionIntents.operator, total: (0, drizzle_orm_1.count)() })
            .from(schema_1.transactionIntents)
            .groupBy(schema_1.transactionIntents.operator)
            .orderBy((0, drizzle_orm_1.sql) `count(*) desc`)
            .limit(10);
    },
    commonFailureReasons: async () => {
        return db_1.db
            .select({ reason: schema_1.transactionIntents.failureReason, total: (0, drizzle_orm_1.count)() })
            .from(schema_1.transactionIntents)
            .where((0, drizzle_orm_1.isNotNull)(schema_1.transactionIntents.failureReason))
            .groupBy(schema_1.transactionIntents.failureReason)
            .orderBy((0, drizzle_orm_1.sql) `count(*) desc`)
            .limit(10);
    },
    bundleUsageStats: async () => {
        return db_1.db
            .select({ bundleId: schema_1.transactionIntents.bundleId, total: (0, drizzle_orm_1.count)() })
            .from(schema_1.transactionIntents)
            .where((0, drizzle_orm_1.isNotNull)(schema_1.transactionIntents.bundleId))
            .groupBy(schema_1.transactionIntents.bundleId)
            .orderBy((0, drizzle_orm_1.sql) `count(*) desc`)
            .limit(20);
    },
    activeUsers: async () => {
        const now = new Date();
        const seven = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const thirty = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const [last7] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.users).where((0, drizzle_orm_1.gte)(schema_1.users.lastLoginAt, seven));
        const [last30] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.users).where((0, drizzle_orm_1.gte)(schema_1.users.lastLoginAt, thirty));
        return {
            last7Days: last7?.total ?? 0,
            last30Days: last30?.total ?? 0
        };
    }
};
