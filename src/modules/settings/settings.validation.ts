import { z } from "zod";

export const updateSettingsSchema = z.object({
  darkMode: z.boolean().optional(),
  notificationsEnabled: z.boolean().optional(),
  biometricEnabled: z.boolean().optional(),
  defaultSimSlot: z.coerce.number().int().min(1).max(4).optional(),
  preferredOperator: z.string().max(40).optional().nullable(),
  lowDataMode: z.boolean().optional(),
  language: z.string().min(2).max(10).optional(),
  quickActionsOrder: z.array(z.string().max(40)).max(20).optional()
});
