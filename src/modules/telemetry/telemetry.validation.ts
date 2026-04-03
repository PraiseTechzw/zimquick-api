import { z } from "zod";

export const severitySchema = z.enum(["debug", "info", "warn", "error", "fatal"]);

export const ingestTelemetrySchema = z.object({
  deviceId: z.string().uuid().optional(),
  eventType: z.string().min(2).max(80),
  severity: severitySchema.default("info"),
  message: z.string().min(2).max(3000),
  errorCode: z.string().max(50).optional(),
  context: z.record(z.unknown()).default({})
});

export const telemetryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  eventType: z.string().optional(),
  severity: severitySchema.optional(),
  userId: z.string().uuid().optional(),
  deviceId: z.string().uuid().optional()
});
