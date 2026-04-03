"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTransactionsQuerySchema = exports.transactionIdParamSchema = exports.updateStatusSchema = exports.createIntentSchema = exports.statusSchema = exports.operationTypeSchema = void 0;
const zod_1 = require("zod");
exports.operationTypeSchema = zod_1.z.enum(["send_money", "buy_airtime", "buy_data", "check_balance"]);
exports.statusSchema = zod_1.z.enum(["pending", "initiated", "success", "failed", "cancelled", "timeout"]);
exports.createIntentSchema = zod_1.z.object({
    deviceId: zod_1.z.string().uuid(),
    operationType: exports.operationTypeSchema,
    operator: zod_1.z.string().min(2).max(40),
    simSlot: zod_1.z.coerce.number().int().min(1).max(4).optional(),
    recipientNumber: zod_1.z.string().min(7).max(20).optional(),
    amount: zod_1.z.coerce.number().positive().optional(),
    bundleId: zod_1.z.string().uuid().optional(),
    clientReference: zod_1.z.string().min(5).max(100),
    metadata: zod_1.z.record(zod_1.z.unknown()).optional()
});
exports.updateStatusSchema = zod_1.z.object({
    status: exports.statusSchema,
    failureReason: zod_1.z.string().max(500).optional(),
    metadata: zod_1.z.record(zod_1.z.unknown()).optional()
});
exports.transactionIdParamSchema = zod_1.z.object({ id: zod_1.z.string().uuid() });
exports.listTransactionsQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    status: exports.statusSchema.optional(),
    operationType: exports.operationTypeSchema.optional()
});
