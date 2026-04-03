import { and, asc, desc, eq, ilike } from "drizzle-orm";
import { db } from "../../db";
import { bundles } from "../../db/schema";

export const BundlesRepository = {
  list: async (filters: { operator?: string; type?: string; active?: boolean; sort: "asc" | "desc" }) => {
    const conditions = [];
    if (filters.operator) {
      conditions.push(ilike(bundles.operator, filters.operator));
    }
    if (filters.type) {
      conditions.push(eq(bundles.bundleType, filters.type as any));
    }
    if (typeof filters.active === "boolean") {
      conditions.push(eq(bundles.isActive, filters.active));
    }

    const rows = await db
      .select()
      .from(bundles)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(filters.sort === "asc" ? asc(bundles.sortOrder) : desc(bundles.sortOrder));

    return rows;
  },

  create: async (input: typeof bundles.$inferInsert) => {
    const [row] = await db.insert(bundles).values(input).returning();
    return row;
  },

  update: async (id: string, input: Partial<typeof bundles.$inferInsert>) => {
    const [row] = await db.update(bundles).set({ ...input, updatedAt: new Date() }).where(eq(bundles.id, id)).returning();
    return row;
  },

  disable: async (id: string) => {
    const [row] = await db.update(bundles).set({ isActive: false, updatedAt: new Date() }).where(eq(bundles.id, id)).returning();
    return row;
  }
};
