"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.ActivityRepository = {
    create: async (input) => {
        const [row] = await db_1.db
            .insert(schema_1.activityLogs)
            .values({
            userId: input.userId,
            action: input.action,
            category: input.category,
            context: input.context ?? {}
        })
            .returning();
        return row;
    },
    listByUser: async (userId, page, limit) => {
        const offset = (page - 1) * limit;
        const [totalRow] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.activityLogs).where((0, drizzle_orm_1.eq)(schema_1.activityLogs.userId, userId));
        const rows = await db_1.db
            .select()
            .from(schema_1.activityLogs)
            .where((0, drizzle_orm_1.eq)(schema_1.activityLogs.userId, userId))
            .orderBy((0, drizzle_orm_1.desc)(schema_1.activityLogs.createdAt))
            .limit(limit)
            .offset(offset);
        return { rows, total: totalRow?.total ?? 0 };
    }
};
