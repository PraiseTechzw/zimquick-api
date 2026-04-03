"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.TransactionsRepository = {
    create: async (input) => {
        const [row] = await db_1.db.insert(schema_1.transactionIntents).values(input).returning();
        return row;
    },
    findOwnedById: async (id, userId) => {
        const [row] = await db_1.db.select().from(schema_1.transactionIntents).where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.transactionIntents.id, id), (0, drizzle_orm_1.eq)(schema_1.transactionIntents.userId, userId)));
        return row;
    },
    updateOwnedStatus: async (id, userId, input) => {
        const [row] = await db_1.db
            .update(schema_1.transactionIntents)
            .set({
            status: input.status,
            failureReason: input.failureReason,
            metadata: input.metadata,
            completedAt: ["success", "failed", "cancelled", "timeout"].includes(input.status ?? "") ? new Date() : null
        })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.transactionIntents.id, id), (0, drizzle_orm_1.eq)(schema_1.transactionIntents.userId, userId)))
            .returning();
        return row;
    },
    listOwned: async (userId, page, limit, filters) => {
        const clauses = [(0, drizzle_orm_1.eq)(schema_1.transactionIntents.userId, userId)];
        if (filters.status) {
            clauses.push((0, drizzle_orm_1.eq)(schema_1.transactionIntents.status, filters.status));
        }
        if (filters.operationType) {
            clauses.push((0, drizzle_orm_1.eq)(schema_1.transactionIntents.operationType, filters.operationType));
        }
        const offset = (page - 1) * limit;
        const [totalRow] = await db_1.db.select({ total: (0, drizzle_orm_1.count)() }).from(schema_1.transactionIntents).where((0, drizzle_orm_1.and)(...clauses));
        const rows = await db_1.db
            .select()
            .from(schema_1.transactionIntents)
            .where((0, drizzle_orm_1.and)(...clauses))
            .orderBy((0, drizzle_orm_1.desc)(schema_1.transactionIntents.initiatedAt))
            .limit(limit)
            .offset(offset);
        return { rows, total: totalRow?.total ?? 0 };
    }
};
