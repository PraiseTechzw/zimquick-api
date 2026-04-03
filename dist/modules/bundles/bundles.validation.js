"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bundleIdParamSchema = exports.updateBundleSchema = exports.createBundleSchema = exports.bundleFilterSchema = exports.bundleTypeEnum = void 0;
const zod_1 = require("zod");
exports.bundleTypeEnum = zod_1.z.enum(["airtime", "daily", "weekly", "monthly", "night", "social", "other"]);
exports.bundleFilterSchema = zod_1.z.object({
    operator: zod_1.z.string().optional(),
    type: exports.bundleTypeEnum.optional(),
    active: zod_1.z.coerce.boolean().optional(),
    sort: zod_1.z.enum(["asc", "desc"]).default("asc")
});
exports.createBundleSchema = zod_1.z.object({
    operator: zod_1.z.string().min(2).max(40),
    bundleType: exports.bundleTypeEnum,
    title: zod_1.z.string().min(2).max(150),
    description: zod_1.z.string().min(3),
    amountUsd: zod_1.z.coerce.number().positive(),
    dataSize: zod_1.z.string().max(40).optional(),
    validityText: zod_1.z.string().min(2).max(80),
    isActive: zod_1.z.boolean().default(true),
    sortOrder: zod_1.z.coerce.number().int().default(0),
    badge: zod_1.z.string().max(40).optional()
});
exports.updateBundleSchema = exports.createBundleSchema.partial();
exports.bundleIdParamSchema = zod_1.z.object({ id: zod_1.z.string().uuid() });
