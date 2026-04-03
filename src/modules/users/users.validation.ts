import { z } from "zod";

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(120).optional(),
  phoneNumber: z.string().min(7).max(20).optional(),
  country: z.string().min(2).max(80).optional(),
  preferredCurrency: z.string().min(3).max(8).optional(),
  avatarUrl: z.string().url().optional().nullable()
});
