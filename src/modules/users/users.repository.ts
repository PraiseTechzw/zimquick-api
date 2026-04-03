import { and, eq } from "drizzle-orm";
import { db } from "../../db";
import { userSettings, users } from "../../db/schema";

export const UsersRepository = {
  create: async (input: {
    fullName: string;
    email: string;
    phoneNumber?: string;
    passwordHash: string;
    country: string;
    preferredCurrency: string;
  }) => {
    const [user] = await db.insert(users).values(input).returning();

    await db.insert(userSettings).values({
      userId: user.id,
      quickActionsOrder: ["send_money", "buy_airtime", "buy_data", "check_balance"]
    });

    return user;
  },

  findByEmail: async (email: string) => {
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    return user;
  },

  findById: async (id: string) => {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  },

  updateById: async (
    id: string,
    input: Partial<{
      fullName: string;
      phoneNumber: string | null;
      country: string;
      preferredCurrency: string;
      avatarUrl: string | null;
      passwordHash: string;
      tokenVersion: number;
      lastLoginAt: Date;
    }>
  ) => {
    const [user] = await db
      .update(users)
      .set({ ...input, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  },

  assertOwnership: async (userId: string, targetUserId: string) => {
    if (userId !== targetUserId) {
      return false;
    }
    const [user] = await db.select({ id: users.id }).from(users).where(and(eq(users.id, targetUserId)));
    return Boolean(user);
  }
};
