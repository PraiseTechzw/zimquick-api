import { and, count, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { activityLogs } from "../../db/schema";

export const ActivityRepository = {
  create: async (input: { userId: string; action: string; category: string; context?: Record<string, unknown> }) => {
    const [row] = await db
      .insert(activityLogs)
      .values({
        userId: input.userId,
        action: input.action,
        category: input.category,
        context: input.context ?? {}
      })
      .returning();
    return row;
  },

  listByUser: async (userId: string, page: number, limit: number) => {
    const offset = (page - 1) * limit;
    const [totalRow] = await db.select({ total: count() }).from(activityLogs).where(eq(activityLogs.userId, userId));
    const rows = await db
      .select()
      .from(activityLogs)
      .where(eq(activityLogs.userId, userId))
      .orderBy(desc(activityLogs.createdAt))
      .limit(limit)
      .offset(offset);

    return { rows, total: totalRow?.total ?? 0 };
  }
};
