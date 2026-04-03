"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const uuid_1 = require("uuid");
const env_1 = require("../../config/env");
const jwt_1 = require("../../config/jwt");
const errors_1 = require("../../utils/errors");
const security_1 = require("../../utils/security");
const users_repository_1 = require("../users/users.repository");
const auth_repository_1 = require("./auth.repository");
const activity_service_1 = require("../activity/activity.service");
const sanitizeUser = (user) => ({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    role: user.role
});
const issueTokenPair = async (user) => {
    const refreshTokenId = (0, uuid_1.v4)();
    const accessToken = (0, jwt_1.signAccessToken)({
        sub: user.id,
        role: user.role,
        tokenVersion: user.tokenVersion
    });
    const refreshToken = (0, jwt_1.signRefreshToken)({
        sub: user.id,
        tokenId: refreshTokenId,
        tokenVersion: user.tokenVersion
    });
    const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
    const exp = typeof payload.exp === "number" ? new Date(payload.exp * 1000) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await auth_repository_1.AuthRepository.createRefreshToken({
        id: refreshTokenId,
        userId: user.id,
        tokenHash: (0, security_1.hashToken)(refreshToken),
        expiresAt: exp
    });
    return { accessToken, refreshToken };
};
exports.AuthService = {
    register: async (input) => {
        const existing = await users_repository_1.UsersRepository.findByEmail(input.email);
        if (existing) {
            throw new errors_1.AppError("Email already registered", 409);
        }
        const passwordHash = await bcrypt_1.default.hash(input.password, env_1.env.BCRYPT_SALT_ROUNDS);
        const user = await users_repository_1.UsersRepository.create({
            fullName: input.fullName,
            email: input.email.toLowerCase(),
            phoneNumber: input.phoneNumber,
            passwordHash,
            country: env_1.env.DEFAULT_COUNTRY,
            preferredCurrency: "USD"
        });
        const tokens = await issueTokenPair(user);
        await activity_service_1.ActivityService.log({ userId: user.id, action: "Account created", category: "auth" });
        return {
            user: sanitizeUser(user),
            ...tokens
        };
    },
    login: async (input) => {
        const user = await users_repository_1.UsersRepository.findByEmail(input.email.toLowerCase());
        if (!user) {
            throw new errors_1.AppError("Invalid credentials", 401);
        }
        const isValid = await bcrypt_1.default.compare(input.password, user.passwordHash);
        if (!isValid) {
            throw new errors_1.AppError("Invalid credentials", 401);
        }
        await users_repository_1.UsersRepository.updateById(user.id, { lastLoginAt: new Date() });
        await auth_repository_1.AuthRepository.addAuditLog({
            userId: user.id,
            action: "auth.login",
            resource: "user",
            resourceId: user.id,
            ipAddress: input.ipAddress,
            userAgent: input.userAgent
        });
        await activity_service_1.ActivityService.log({ userId: user.id, action: "Login from device", category: "auth" });
        const tokens = await issueTokenPair(user);
        return {
            user: sanitizeUser(user),
            ...tokens
        };
    },
    refreshToken: async (refreshToken) => {
        const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
        const user = await users_repository_1.UsersRepository.findById(payload.sub);
        if (!user) {
            throw new errors_1.AppError("Invalid refresh token", 401);
        }
        if (payload.tokenVersion !== user.tokenVersion) {
            throw new errors_1.AppError("Refresh token invalidated", 401);
        }
        const stored = await auth_repository_1.AuthRepository.findRefreshTokenByHash((0, security_1.hashToken)(refreshToken));
        if (!stored) {
            throw new errors_1.AppError("Refresh token not recognized", 401);
        }
        const rotated = await issueTokenPair(user);
        await auth_repository_1.AuthRepository.revokeRefreshToken(stored.id);
        return rotated;
    },
    logout: async (refreshToken, userId) => {
        const hashed = (0, security_1.hashToken)(refreshToken);
        const stored = await auth_repository_1.AuthRepository.findRefreshTokenByHash(hashed);
        if (stored) {
            await auth_repository_1.AuthRepository.revokeRefreshToken(stored.id);
            if (userId) {
                await auth_repository_1.AuthRepository.addAuditLog({ userId, action: "auth.logout", resource: "refresh_token", resourceId: stored.id });
            }
        }
        return { revoked: Boolean(stored) };
    },
    getCurrentUser: async (userId) => {
        const user = await users_repository_1.UsersRepository.findById(userId);
        if (!user) {
            throw new errors_1.AppError("User not found", 404);
        }
        return sanitizeUser(user);
    },
    changePassword: async (userId, input) => {
        const user = await users_repository_1.UsersRepository.findById(userId);
        if (!user) {
            throw new errors_1.AppError("User not found", 404);
        }
        const match = await bcrypt_1.default.compare(input.currentPassword, user.passwordHash);
        if (!match) {
            throw new errors_1.AppError("Current password is incorrect", 400);
        }
        const passwordHash = await bcrypt_1.default.hash(input.newPassword, env_1.env.BCRYPT_SALT_ROUNDS);
        await users_repository_1.UsersRepository.updateById(userId, { passwordHash });
        await auth_repository_1.AuthRepository.incrementTokenVersion(userId);
        await auth_repository_1.AuthRepository.revokeAllUserRefreshTokens(userId);
        await activity_service_1.ActivityService.log({ userId, action: "Password changed", category: "auth" });
        return { changed: true };
    },
    forgotPassword: async (email) => {
        const user = await users_repository_1.UsersRepository.findByEmail(email.toLowerCase());
        if (!user) {
            return { accepted: true };
        }
        const rawToken = (0, uuid_1.v4)();
        const otpCode = (0, security_1.generateOtp)();
        await auth_repository_1.AuthRepository.createPasswordResetToken({
            userId: user.id,
            tokenHash: (0, security_1.hashToken)(rawToken),
            otpCode,
            expiresAt: new Date(Date.now() + 15 * 60 * 1000)
        });
        await auth_repository_1.AuthRepository.addAuditLog({
            userId: user.id,
            action: "auth.forgot_password",
            resource: "password_reset"
        });
        return {
            accepted: true,
            resetToken: rawToken,
            otpCode
        };
    },
    resetPassword: async (input) => {
        const tokenHash = (0, security_1.hashToken)(input.token);
        const resetToken = await auth_repository_1.AuthRepository.findValidResetToken(tokenHash, input.otpCode);
        if (!resetToken) {
            throw new errors_1.AppError("Invalid or expired reset token", 400);
        }
        const user = await users_repository_1.UsersRepository.findById(resetToken.userId);
        if (!user) {
            throw new errors_1.AppError("User not found", 404);
        }
        const passwordHash = await bcrypt_1.default.hash(input.newPassword, env_1.env.BCRYPT_SALT_ROUNDS);
        await users_repository_1.UsersRepository.updateById(user.id, { passwordHash });
        await auth_repository_1.AuthRepository.useResetToken(resetToken.id);
        await auth_repository_1.AuthRepository.incrementTokenVersion(user.id);
        await auth_repository_1.AuthRepository.revokeAllUserRefreshTokens(user.id);
        await activity_service_1.ActivityService.log({ userId: user.id, action: "Password reset", category: "auth" });
        return { reset: true };
    }
};
