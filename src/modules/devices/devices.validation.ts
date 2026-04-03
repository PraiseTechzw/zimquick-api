import { z } from "zod";

export const registerDeviceSchema = z.object({
  deviceId: z.string().min(3).max(255),
  deviceName: z.string().min(2).max(120),
  manufacturer: z.string().min(2).max(120),
  model: z.string().min(1).max(120),
  androidVersion: z.string().min(1).max(30),
  appVersion: z.string().min(1).max(30),
  simCount: z.coerce.number().int().min(1).max(4).default(1),
  activeSimSlot: z.coerce.number().int().min(1).max(4).optional(),
  pushToken: z.string().optional()
});

export const updateDeviceSchema = registerDeviceSchema.partial().omit({ deviceId: true });

export const deviceIdParamSchema = z.object({
  id: z.string().uuid()
});
