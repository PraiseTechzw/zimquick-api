import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "../../db";
import { devices } from "../../db/schema";

export const DevicesRepository = {
  upsert: async (
    userId: string,
    input: {
      deviceId: string;
      deviceName: string;
      manufacturer: string;
      model: string;
      androidVersion: string;
      appVersion: string;
      simCount: number;
      activeSimSlot?: number;
      pushToken?: string;
    }
  ) => {
    const existing = await db
      .select()
      .from(devices)
      .where(and(eq(devices.userId, userId), eq(devices.deviceId, input.deviceId), isNull(devices.revokedAt)));

    if (existing.length > 0) {
      const [updated] = await db
        .update(devices)
        .set({ ...input, lastSeenAt: new Date(), updatedAt: new Date() })
        .where(eq(devices.id, existing[0].id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(devices)
      .values({
        ...input,
        userId,
        lastSeenAt: new Date()
      })
      .returning();

    return created;
  },

  listByUser: async (userId: string) => {
    return db
      .select()
      .from(devices)
      .where(and(eq(devices.userId, userId), isNull(devices.revokedAt)))
      .orderBy(desc(devices.lastSeenAt));
  },

  findOwnedById: async (id: string, userId: string) => {
    const [row] = await db
      .select()
      .from(devices)
      .where(and(eq(devices.id, id), eq(devices.userId, userId), isNull(devices.revokedAt)));
    return row;
  },

  updateOwned: async (id: string, userId: string, input: Partial<typeof devices.$inferInsert>) => {
    const [row] = await db
      .update(devices)
      .set({ ...input, lastSeenAt: new Date(), updatedAt: new Date() })
      .where(and(eq(devices.id, id), eq(devices.userId, userId), isNull(devices.revokedAt)))
      .returning();
    return row;
  },

  revoke: async (id: string, userId: string) => {
    const [row] = await db
      .update(devices)
      .set({ revokedAt: new Date(), updatedAt: new Date() })
      .where(and(eq(devices.id, id), eq(devices.userId, userId), isNull(devices.revokedAt)))
      .returning();
    return row;
  }
};
