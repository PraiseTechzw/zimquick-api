"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevicesRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.DevicesRepository = {
    upsert: async (userId, input) => {
        const existing = await db_1.db
            .select()
            .from(schema_1.devices)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.devices.userId, userId), (0, drizzle_orm_1.eq)(schema_1.devices.deviceId, input.deviceId), (0, drizzle_orm_1.isNull)(schema_1.devices.revokedAt)));
        if (existing.length > 0) {
            const [updated] = await db_1.db
                .update(schema_1.devices)
                .set({ ...input, lastSeenAt: new Date(), updatedAt: new Date() })
                .where((0, drizzle_orm_1.eq)(schema_1.devices.id, existing[0].id))
                .returning();
            return updated;
        }
        const [created] = await db_1.db
            .insert(schema_1.devices)
            .values({
            ...input,
            userId,
            lastSeenAt: new Date()
        })
            .returning();
        return created;
    },
    listByUser: async (userId) => {
        return db_1.db
            .select()
            .from(schema_1.devices)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.devices.userId, userId), (0, drizzle_orm_1.isNull)(schema_1.devices.revokedAt)))
            .orderBy((0, drizzle_orm_1.desc)(schema_1.devices.lastSeenAt));
    },
    findOwnedById: async (id, userId) => {
        const [row] = await db_1.db
            .select()
            .from(schema_1.devices)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.devices.id, id), (0, drizzle_orm_1.eq)(schema_1.devices.userId, userId), (0, drizzle_orm_1.isNull)(schema_1.devices.revokedAt)));
        return row;
    },
    updateOwned: async (id, userId, input) => {
        const [row] = await db_1.db
            .update(schema_1.devices)
            .set({ ...input, lastSeenAt: new Date(), updatedAt: new Date() })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.devices.id, id), (0, drizzle_orm_1.eq)(schema_1.devices.userId, userId), (0, drizzle_orm_1.isNull)(schema_1.devices.revokedAt)))
            .returning();
        return row;
    },
    revoke: async (id, userId) => {
        const [row] = await db_1.db
            .update(schema_1.devices)
            .set({ revokedAt: new Date(), updatedAt: new Date() })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.devices.id, id), (0, drizzle_orm_1.eq)(schema_1.devices.userId, userId), (0, drizzle_orm_1.isNull)(schema_1.devices.revokedAt)))
            .returning();
        return row;
    }
};
