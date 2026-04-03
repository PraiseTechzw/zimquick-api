import { and, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { contacts } from "../../db/schema";

export const ContactsRepository = {
  create: async (userId: string, input: { contactName: string; phoneNumber: string; networkProvider?: string; isFavorite?: boolean }) => {
    const [row] = await db.insert(contacts).values({ userId, ...input }).returning();
    return row;
  },

  list: async (userId: string) => {
    return db.select().from(contacts).where(eq(contacts.userId, userId)).orderBy(desc(contacts.updatedAt));
  },

  update: async (id: string, userId: string, input: Partial<typeof contacts.$inferInsert>) => {
    const [row] = await db
      .update(contacts)
      .set({ ...input, updatedAt: new Date() })
      .where(and(eq(contacts.id, id), eq(contacts.userId, userId)))
      .returning();
    return row;
  },

  remove: async (id: string, userId: string) => {
    const [row] = await db.delete(contacts).where(and(eq(contacts.id, id), eq(contacts.userId, userId))).returning();
    return row;
  },

  recent: async (userId: string, limit: number) => {
    return db.select().from(contacts).where(eq(contacts.userId, userId)).orderBy(desc(contacts.updatedAt)).limit(limit);
  }
};
