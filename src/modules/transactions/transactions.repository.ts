import { and, count, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { transactionIntents } from "../../db/schema";

export const TransactionsRepository = {
  create: async (input: typeof transactionIntents.$inferInsert) => {
    const [row] = await db.insert(transactionIntents).values(input).returning();
    return row;
  },

  findOwnedById: async (id: string, userId: string) => {
    const [row] = await db.select().from(transactionIntents).where(and(eq(transactionIntents.id, id), eq(transactionIntents.userId, userId)));
    return row;
  },

  updateOwnedStatus: async (
    id: string,
    userId: string,
    input: { status: typeof transactionIntents.$inferInsert.status; failureReason?: string; metadata?: Record<string, unknown> }
  ) => {
    const [row] = await db
      .update(transactionIntents)
      .set({
        status: input.status,
        failureReason: input.failureReason,
        metadata: input.metadata,
        completedAt: ["success", "failed", "cancelled", "timeout"].includes(input.status ?? "") ? new Date() : null
      })
      .where(and(eq(transactionIntents.id, id), eq(transactionIntents.userId, userId)))
      .returning();

    return row;
  },

  listOwned: async (userId: string, page: number, limit: number, filters: { status?: string; operationType?: string }) => {
    const clauses = [eq(transactionIntents.userId, userId)];
    if (filters.status) {
      clauses.push(eq(transactionIntents.status, filters.status as any));
    }
    if (filters.operationType) {
      clauses.push(eq(transactionIntents.operationType, filters.operationType as any));
    }

    const offset = (page - 1) * limit;
    const [totalRow] = await db.select({ total: count() }).from(transactionIntents).where(and(...clauses));

    const rows = await db
      .select()
      .from(transactionIntents)
      .where(and(...clauses))
      .orderBy(desc(transactionIntents.initiatedAt))
      .limit(limit)
      .offset(offset);

    return { rows, total: totalRow?.total ?? 0 };
  }
};
