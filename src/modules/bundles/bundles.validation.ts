import { z } from "zod";

export const bundleTypeEnum = z.enum(["airtime", "daily", "weekly", "monthly", "night", "social", "other"]);

export const bundleFilterSchema = z.object({
  operator: z.string().optional(),
  type: bundleTypeEnum.optional(),
  active: z.coerce.boolean().optional(),
  sort: z.enum(["asc", "desc"]).default("asc")
});

export const createBundleSchema = z.object({
  operator: z.string().min(2).max(40),
  bundleType: bundleTypeEnum,
  title: z.string().min(2).max(150),
  description: z.string().min(3),
  amountUsd: z.coerce.number().positive(),
  dataSize: z.string().max(40).optional(),
  validityText: z.string().min(2).max(80),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
  badge: z.string().max(40).optional()
});

export const updateBundleSchema = createBundleSchema.partial();
export const bundleIdParamSchema = z.object({ id: z.string().uuid() });
