"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelemetryRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.TelemetryRepository = {
    create: async (input) => {
        const [row] = await db_1.db.insert(schema_1.telemetryEvents).values(input).returning();
        return row;
    },
    list: async (page, limit, filters) => {
        const clauses = [];
        if (filters.eventType)
            clauses.push((0, drizzle_orm_1.eq)(schema_1.telemetryEvents.eventType, filters.eventType));
        if (filters.severity)
            clauses.push((0, drizzle_orm_1.eq)(schema_1.telemetryEvents.severity, filters.severity));
        if (filters.userId)
            clauses.push((0, drizzle_orm_1.eq)(schema_1.telemetryEvents.userId, filters.userId));
        if (filters.deviceId)
            clauses.push((0, drizzle_orm_1.eq)(schema_1.telemetryEvents.deviceId, filters.deviceId));
        const where = clauses.length ? (0, drizzle_orm_1.and)(...clauses) : undefined;
        const offset = (page - 1) * limit;
        const [totalRow] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.telemetryEvents).where(where);
        const rows = await db_1.db.select().from(schema_1.telemetryEvents).where(where).orderBy((0, drizzle_orm_1.desc)(schema_1.telemetryEvents.createdAt)).limit(limit).offset(offset);
        return { rows, total: totalRow?.total ?? 0 };
    }
};
