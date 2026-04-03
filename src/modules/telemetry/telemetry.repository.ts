import { and, count, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { telemetryEvents } from "../../db/schema";

export const TelemetryRepository = {
  create: async (input: typeof telemetryEvents.$inferInsert) => {
    const [row] = await db.insert(telemetryEvents).values(input).returning();
    return row;
  },

  list: async (
    page: number,
    limit: number,
    filters: { eventType?: string; severity?: string; userId?: string; deviceId?: string }
  ) => {
    const clauses = [];
    if (filters.eventType) clauses.push(eq(telemetryEvents.eventType, filters.eventType));
    if (filters.severity) clauses.push(eq(telemetryEvents.severity, filters.severity as any));
    if (filters.userId) clauses.push(eq(telemetryEvents.userId, filters.userId));
    if (filters.deviceId) clauses.push(eq(telemetryEvents.deviceId, filters.deviceId));

    const where = clauses.length ? and(...clauses) : undefined;
    const offset = (page - 1) * limit;

    const [totalRow] = await db.select({ total: count() }).from(telemetryEvents).where(where);
    const rows = await db.select().from(telemetryEvents).where(where).orderBy(desc(telemetryEvents.createdAt)).limit(limit).offset(offset);

    return { rows, total: totalRow?.total ?? 0 };
  }
};
