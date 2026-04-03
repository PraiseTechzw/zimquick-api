import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { env } from "../../config/env";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../config/jwt";
import { AppError } from "../../utils/errors";
import { generateOtp, hashToken } from "../../utils/security";
import { UsersRepository } from "../users/users.repository";
import { AuthRepository } from "./auth.repository";
import { ActivityService } from "../activity/activity.service";

const sanitizeUser = (user: { id: string; fullName: string; email: string; phoneNumber: string | null; role: "user" | "admin" }) => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  phoneNumber: user.phoneNumber,
  role: user.role
});

const issueTokenPair = async (user: { id: string; role: "user" | "admin"; tokenVersion: number }) => {
  const refreshTokenId = uuidv4();

  const accessToken = signAccessToken({
    sub: user.id,
    role: user.role,
    tokenVersion: user.tokenVersion
  });

  const refreshToken = signRefreshToken({
    sub: user.id,
    tokenId: refreshTokenId,
    tokenVersion: user.tokenVersion
  });

  const payload = verifyRefreshToken(refreshToken);
  const exp = typeof payload.exp === "number" ? new Date(payload.exp * 1000) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await AuthRepository.createRefreshToken({
    id: refreshTokenId,
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: exp
  });

  return { accessToken, refreshToken };
};

export const AuthService = {
  register: async (input: { fullName: string; email: string; phoneNumber?: string; password: string }) => {
    const existing = await UsersRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_SALT_ROUNDS);
    const user = await UsersRepository.create({
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phoneNumber: input.phoneNumber,
      passwordHash,
      country: env.DEFAULT_COUNTRY,
      preferredCurrency: "USD"
    });

    const tokens = await issueTokenPair(user);
    await ActivityService.log({ userId: user.id, action: "Account created", category: "auth" });

    return {
      user: sanitizeUser(user),
      ...tokens
    };
  },

  login: async (input: { email: string; password: string; ipAddress?: string; userAgent?: string }) => {
    const user = await UsersRepository.findByEmail(input.email.toLowerCase());
    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) {
      throw new AppError("Invalid credentials", 401);
    }

    await UsersRepository.updateById(user.id, { lastLoginAt: new Date() });
    await AuthRepository.addAuditLog({
      userId: user.id,
      action: "auth.login",
      resource: "user",
      resourceId: user.id,
      ipAddress: input.ipAddress,
      userAgent: input.userAgent
    });

    await ActivityService.log({ userId: user.id, action: "Login from device", category: "auth" });

    const tokens = await issueTokenPair(user);
    return {
      user: sanitizeUser(user),
      ...tokens
    };
  },

  refreshToken: async (refreshToken: string) => {
    const payload = verifyRefreshToken(refreshToken);
    const user = await UsersRepository.findById(payload.sub);
    if (!user) {
      throw new AppError("Invalid refresh token", 401);
    }

    if (payload.tokenVersion !== user.tokenVersion) {
      throw new AppError("Refresh token invalidated", 401);
    }

    const stored = await AuthRepository.findRefreshTokenByHash(hashToken(refreshToken));
    if (!stored) {
      throw new AppError("Refresh token not recognized", 401);
    }

    const rotated = await issueTokenPair(user);
    await AuthRepository.revokeRefreshToken(stored.id);

    return rotated;
  },

  logout: async (refreshToken: string, userId?: string) => {
    const hashed = hashToken(refreshToken);
    const stored = await AuthRepository.findRefreshTokenByHash(hashed);
    if (stored) {
      await AuthRepository.revokeRefreshToken(stored.id);
      if (userId) {
        await AuthRepository.addAuditLog({ userId, action: "auth.logout", resource: "refresh_token", resourceId: stored.id });
      }
    }

    return { revoked: Boolean(stored) };
  },

  getCurrentUser: async (userId: string) => {
    const user = await UsersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    return sanitizeUser(user);
  },

  changePassword: async (userId: string, input: { currentPassword: string; newPassword: string }) => {
    const user = await UsersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const match = await bcrypt.compare(input.currentPassword, user.passwordHash);
    if (!match) {
      throw new AppError("Current password is incorrect", 400);
    }

    const passwordHash = await bcrypt.hash(input.newPassword, env.BCRYPT_SALT_ROUNDS);
    await UsersRepository.updateById(userId, { passwordHash });
    await AuthRepository.incrementTokenVersion(userId);
    await AuthRepository.revokeAllUserRefreshTokens(userId);
    await ActivityService.log({ userId, action: "Password changed", category: "auth" });

    return { changed: true };
  },

  forgotPassword: async (email: string) => {
    const user = await UsersRepository.findByEmail(email.toLowerCase());
    if (!user) {
      return { accepted: true };
    }

    const rawToken = uuidv4();
    const otpCode = generateOtp();

    await AuthRepository.createPasswordResetToken({
      userId: user.id,
      tokenHash: hashToken(rawToken),
      otpCode,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000)
    });

    await AuthRepository.addAuditLog({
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

  resetPassword: async (input: { token: string; otpCode: string; newPassword: string }) => {
    const tokenHash = hashToken(input.token);
    const resetToken = await AuthRepository.findValidResetToken(tokenHash, input.otpCode);
    if (!resetToken) {
      throw new AppError("Invalid or expired reset token", 400);
    }

    const user = await UsersRepository.findById(resetToken.userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const passwordHash = await bcrypt.hash(input.newPassword, env.BCRYPT_SALT_ROUNDS);
    await UsersRepository.updateById(user.id, { passwordHash });
    await AuthRepository.useResetToken(resetToken.id);
    await AuthRepository.incrementTokenVersion(user.id);
    await AuthRepository.revokeAllUserRefreshTokens(user.id);
    await ActivityService.log({ userId: user.id, action: "Password reset", category: "auth" });

    return { reset: true };
  }
};
