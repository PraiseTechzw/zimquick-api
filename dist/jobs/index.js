"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startJobs = void 0;
const node_cron_1 = __importDefault(require("node-cron"));
const logger_1 = require("../config/logger");
const db_1 = require("../db");
const drizzle_orm_1 = require("drizzle-orm");
const schema_1 = require("../db/schema");
const startJobs = () => {
    node_cron_1.default.schedule("0 */6 * * *", async () => {
        const now = new Date();
        const deleted = await db_1.db.delete(schema_1.refreshTokens).where((0, drizzle_orm_1.and)((0, drizzle_orm_1.lt)(schema_1.refreshTokens.expiresAt, now), (0, drizzle_orm_1.sql) `${schema_1.refreshTokens.revokedAt} is not null`)).returning();
        logger_1.logger.info({ deleted: deleted.length }, "Expired refresh token cleanup complete");
    });
    node_cron_1.default.schedule("*/10 * * * *", async () => {
        const threshold = new Date(Date.now() - 15 * 60 * 1000);
        const updated = await db_1.db
            .update(schema_1.transactionIntents)
            .set({ status: "timeout", failureReason: "Auto-timeout by maintenance job", completedAt: new Date() })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.transactionIntents.status, "pending"), (0, drizzle_orm_1.lt)(schema_1.transactionIntents.initiatedAt, threshold)))
            .returning();
        logger_1.logger.info({ updated: updated.length }, "Timed out long-pending transaction intents");
    });
    node_cron_1.default.schedule("0 0 * * *", async () => {
        const rows = await db_1.db
            .select({ eventType: schema_1.telemetryEvents.eventType, severity: schema_1.telemetryEvents.severity, total: (0, drizzle_orm_1.sql) `count(*)` })
            .from(schema_1.telemetryEvents)
            .where((0, drizzle_orm_1.lt)(schema_1.telemetryEvents.createdAt, new Date()))
            .groupBy(schema_1.telemetryEvents.eventType, schema_1.telemetryEvents.severity);
        logger_1.logger.info({ rows }, "Daily telemetry summary generated");
    });
    logger_1.logger.info("Cron jobs started");
};
exports.startJobs = startJobs;
