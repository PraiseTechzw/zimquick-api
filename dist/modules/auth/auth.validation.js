"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.changePasswordSchema = exports.logoutSchema = exports.refreshSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
const passwordSchema = zod_1.z
    .string()
    .min(8)
    .max(128)
    .regex(/[A-Z]/, "Must include uppercase")
    .regex(/[a-z]/, "Must include lowercase")
    .regex(/[0-9]/, "Must include number")
    .regex(/[^A-Za-z0-9]/, "Must include symbol");
exports.registerSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2).max(120),
    email: zod_1.z.string().email(),
    phoneNumber: zod_1.z.string().min(7).max(20).optional(),
    password: passwordSchema
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1),
    deviceId: zod_1.z.string().min(3).max(255).optional()
});
exports.refreshSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(20)
});
exports.logoutSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(20)
});
exports.changePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1),
    newPassword: passwordSchema
});
exports.forgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.string().email()
});
exports.resetPasswordSchema = zod_1.z.object({
    token: zod_1.z.string().min(10),
    otpCode: zod_1.z.string().min(4).max(10),
    newPassword: passwordSchema
});
