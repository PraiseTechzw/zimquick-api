import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "../../db";
import { auditLogs, passwordResetTokens, refreshTokens, users } from "../../db/schema";

export const AuthRepository = {
  createRefreshToken: async (input: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    id?: string;
    replacedByTokenId?: string;
  }) => {
    const [row] = await db
      .insert(refreshTokens)
      .values({
        id: input.id,
        userId: input.userId,
        tokenHash: input.tokenHash,
        expiresAt: input.expiresAt,
        replacedByTokenId: input.replacedByTokenId
      })
      .returning();

    return row;
  },

  findRefreshTokenByHash: async (tokenHash: string) => {
    const [row] = await db
      .select()
      .from(refreshTokens)
      .where(and(eq(refreshTokens.tokenHash, tokenHash), isNull(refreshTokens.revokedAt), gt(refreshTokens.expiresAt, new Date())));
    return row;
  },

  revokeRefreshToken: async (id: string, replacedByTokenId?: string) => {
    const [row] = await db
      .update(refreshTokens)
      .set({ revokedAt: new Date(), replacedByTokenId: replacedByTokenId ?? null })
      .where(eq(refreshTokens.id, id))
      .returning();
    return row;
  },

  revokeAllUserRefreshTokens: async (userId: string) => {
    await db
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(and(eq(refreshTokens.userId, userId), isNull(refreshTokens.revokedAt)));
  },

  createPasswordResetToken: async (input: {
    userId: string;
    tokenHash: string;
    otpCode: string;
    expiresAt: Date;
  }) => {
    const [row] = await db
      .insert(passwordResetTokens)
      .values({
        userId: input.userId,
        tokenHash: input.tokenHash,
        otpCode: input.otpCode,
        expiresAt: input.expiresAt
      })
      .returning();
    return row;
  },

  findValidResetToken: async (tokenHash: string, otpCode: string) => {
    const [row] = await db
      .select()
      .from(passwordResetTokens)
      .where(
        and(
          eq(passwordResetTokens.tokenHash, tokenHash),
          eq(passwordResetTokens.otpCode, otpCode),
          isNull(passwordResetTokens.usedAt),
          gt(passwordResetTokens.expiresAt, new Date())
        )
      );
    return row;
  },

  useResetToken: async (id: string) => {
    await db.update(passwordResetTokens).set({ usedAt: new Date() }).where(eq(passwordResetTokens.id, id));
  },

  incrementTokenVersion: async (userId: string) => {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) {
      return null;
    }
    const [updated] = await db
      .update(users)
      .set({ tokenVersion: user.tokenVersion + 1, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return updated;
  },

  addAuditLog: async (input: {
    userId?: string;
    action: string;
    resource: string;
    resourceId?: string;
    ipAddress?: string;
    userAgent?: string;
    metadata?: Record<string, unknown>;
  }) => {
    await db.insert(auditLogs).values({
      userId: input.userId,
      action: input.action,
      resource: input.resource,
      resourceId: input.resourceId,
      ipAddress: input.ipAddress,
      userAgent: input.userAgent,
      metadata: input.metadata ?? {}
    });
  }
};
