"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.UsersRepository = {
    create: async (input) => {
        const [user] = await db_1.db.insert(schema_1.users).values(input).returning();
        await db_1.db.insert(schema_1.userSettings).values({
            userId: user.id,
            quickActionsOrder: ["send_money", "buy_airtime", "buy_data", "check_balance"]
        });
        return user;
    },
    findByEmail: async (email) => {
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.email, email.toLowerCase()));
        return user;
    },
    findById: async (id) => {
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, id));
        return user;
    },
    updateById: async (id, input) => {
        const [user] = await db_1.db
            .update(schema_1.users)
            .set({ ...input, updatedAt: new Date() })
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, id))
            .returning();
        return user;
    },
    assertOwnership: async (userId, targetUserId) => {
        if (userId !== targetUserId) {
            return false;
        }
        const [user] = await db_1.db.select({ id: schema_1.users.id }).from(schema_1.users).where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.users.id, targetUserId)));
        return Boolean(user);
    }
};
