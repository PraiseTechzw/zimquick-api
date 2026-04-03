import { z } from "zod";

export const operationTypeSchema = z.enum(["send_money", "buy_airtime", "buy_data", "check_balance"]);
export const statusSchema = z.enum(["pending", "initiated", "success", "failed", "cancelled", "timeout"]);

export const createIntentSchema = z.object({
  deviceId: z.string().uuid(),
  operationType: operationTypeSchema,
  operator: z.string().min(2).max(40),
  simSlot: z.coerce.number().int().min(1).max(4).optional(),
  recipientNumber: z.string().min(7).max(20).optional(),
  amount: z.coerce.number().positive().optional(),
  bundleId: z.string().uuid().optional(),
  clientReference: z.string().min(5).max(100),
  metadata: z.record(z.unknown()).optional()
});

export const updateStatusSchema = z.object({
  status: statusSchema,
  failureReason: z.string().max(500).optional(),
  metadata: z.record(z.unknown()).optional()
});

export const transactionIdParamSchema = z.object({ id: z.string().uuid() });

export const listTransactionsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  status: statusSchema.optional(),
  operationType: operationTypeSchema.optional()
});
