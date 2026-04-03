"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepository = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = require("../../db");
const schema_1 = require("../../db/schema");
exports.AuthRepository = {
    createRefreshToken: async (input) => {
        const [row] = await db_1.db
            .insert(schema_1.refreshTokens)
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
    findRefreshTokenByHash: async (tokenHash) => {
        const [row] = await db_1.db
            .select()
            .from(schema_1.refreshTokens)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.refreshTokens.tokenHash, tokenHash), (0, drizzle_orm_1.isNull)(schema_1.refreshTokens.revokedAt), (0, drizzle_orm_1.gt)(schema_1.refreshTokens.expiresAt, new Date())));
        return row;
    },
    revokeRefreshToken: async (id, replacedByTokenId) => {
        const [row] = await db_1.db
            .update(schema_1.refreshTokens)
            .set({ revokedAt: new Date(), replacedByTokenId: replacedByTokenId ?? null })
            .where((0, drizzle_orm_1.eq)(schema_1.refreshTokens.id, id))
            .returning();
        return row;
    },
    revokeAllUserRefreshTokens: async (userId) => {
        await db_1.db
            .update(schema_1.refreshTokens)
            .set({ revokedAt: new Date() })
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.refreshTokens.userId, userId), (0, drizzle_orm_1.isNull)(schema_1.refreshTokens.revokedAt)));
    },
    createPasswordResetToken: async (input) => {
        const [row] = await db_1.db
            .insert(schema_1.passwordResetTokens)
            .values({
            userId: input.userId,
            tokenHash: input.tokenHash,
            otpCode: input.otpCode,
            expiresAt: input.expiresAt
        })
            .returning();
        return row;
    },
    findValidResetToken: async (tokenHash, otpCode) => {
        const [row] = await db_1.db
            .select()
            .from(schema_1.passwordResetTokens)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.passwordResetTokens.tokenHash, tokenHash), (0, drizzle_orm_1.eq)(schema_1.passwordResetTokens.otpCode, otpCode), (0, drizzle_orm_1.isNull)(schema_1.passwordResetTokens.usedAt), (0, drizzle_orm_1.gt)(schema_1.passwordResetTokens.expiresAt, new Date())));
        return row;
    },
    useResetToken: async (id) => {
        await db_1.db.update(schema_1.passwordResetTokens).set({ usedAt: new Date() }).where((0, drizzle_orm_1.eq)(schema_1.passwordResetTokens.id, id));
    },
    incrementTokenVersion: async (userId) => {
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, userId));
        if (!user) {
            return null;
        }
        const [updated] = await db_1.db
            .update(schema_1.users)
            .set({ tokenVersion: user.tokenVersion + 1, updatedAt: new Date() })
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, userId))
            .returning();
        return updated;
    },
    addAuditLog: async (input) => {
        await db_1.db.insert(schema_1.auditLogs).values({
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
