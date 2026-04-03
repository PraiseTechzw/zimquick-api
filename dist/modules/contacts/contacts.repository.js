"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.ContactsRepository = {
    create: async (userId, input) => {
        const [row] = await db_1.db.insert(schema_1.contacts).values({ userId, ...input }).returning();
        return row;
    },
    list: async (userId) => {
        return db_1.db.select().from(schema_1.contacts).where((0, drizzle_orm_1.eq)(schema_1.contacts.userId, userId)).orderBy((0, drizzle_orm_1.desc)(schema_1.contacts.updatedAt));
    },
    update: async (id, userId, input) => {
        const [row] = await db_1.db
            .update(schema_1.contacts)
            .set({ ...input, updatedAt: new Date() })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.contacts.id, id), (0, drizzle_orm_1.eq)(schema_1.contacts.userId, userId)))
            .returning();
        return row;
    },
    remove: async (id, userId) => {
        const [row] = await db_1.db.delete(schema_1.contacts).where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.contacts.id, id), (0, drizzle_orm_1.eq)(schema_1.contacts.userId, userId))).returning();
        return row;
    },
    recent: async (userId, limit) => {
        return db_1.db.select().from(schema_1.contacts).where((0, drizzle_orm_1.eq)(schema_1.contacts.userId, userId)).orderBy((0, drizzle_orm_1.desc)(schema_1.contacts.updatedAt)).limit(limit);
    }
};
