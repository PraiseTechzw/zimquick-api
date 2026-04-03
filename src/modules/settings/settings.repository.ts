import { eq } from "drizzle-orm";
import { db } from "../../db";
import { userSettings } from "../../db/schema";

export const SettingsRepository = {
  getByUserId: async (userId: string) => {
    const [row] = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    return row;
  },

  updateByUserId: async (userId: string, input: Partial<typeof userSettings.$inferInsert>) => {
    const [row] = await db.update(userSettings).set({ ...input, updatedAt: new Date() }).where(eq(userSettings.userId, userId)).returning();
    return row;
  }
};
