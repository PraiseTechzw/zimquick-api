"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.SettingsRepository = {
    getByUserId: async (userId) => {
        const [row] = await db_1.db.select().from(schema_1.userSettings).where((0, drizzle_orm_1.eq)(schema_1.userSettings.userId, userId));
        return row;
    },
    updateByUserId: async (userId, input) => {
        const [row] = await db_1.db.update(schema_1.userSettings).set({ ...input, updatedAt: new Date() }).where((0, drizzle_orm_1.eq)(schema_1.userSettings.userId, userId)).returning();
        return row;
    }
};
