"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileSchema = void 0;
const zod_1 = require("zod");
exports.updateProfileSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2).max(120).optional(),
    phoneNumber: zod_1.z.string().min(7).max(20).optional(),
    country: zod_1.z.string().min(2).max(80).optional(),
    preferredCurrency: zod_1.z.string().min(3).max(8).optional(),
    avatarUrl: zod_1.z.string().url().optional().nullable()
});
