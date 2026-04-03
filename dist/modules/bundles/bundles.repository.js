"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BundlesRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.BundlesRepository = {
    list: async (filters) => {
        const conditions = [];
        if (filters.operator) {
            conditions.push((0, drizzle_orm_1.ilike)(schema_1.bundles.operator, filters.operator));
        }
        if (filters.type) {
            conditions.push((0, drizzle_orm_1.eq)(schema_1.bundles.bundleType, filters.type));
        }
        if (typeof filters.active === "boolean") {
            conditions.push((0, drizzle_orm_1.eq)(schema_1.bundles.isActive, filters.active));
        }
        const rows = await db_1.db
            .select()
            .from(schema_1.bundles)
            .where(conditions.length ? (0, drizzle_orm_1.and)(...conditions) : undefined)
            .orderBy(filters.sort === "asc" ? (0, drizzle_orm_1.asc)(schema_1.bundles.sortOrder) : (0, drizzle_orm_1.desc)(schema_1.bundles.sortOrder));
        return rows;
    },
    create: async (input) => {
        const [row] = await db_1.db.insert(schema_1.bundles).values(input).returning();
        return row;
    },
    update: async (id, input) => {
        const [row] = await db_1.db.update(schema_1.bundles).set({ ...input, updatedAt: new Date() }).where((0, drizzle_orm_1.eq)(schema_1.bundles.id, id)).returning();
        return row;
    },
    disable: async (id) => {
        const [row] = await db_1.db.update(schema_1.bundles).set({ isActive: false, updatedAt: new Date() }).where((0, drizzle_orm_1.eq)(schema_1.bundles.id, id)).returning();
        return row;
    }
};
