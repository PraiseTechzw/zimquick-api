"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.telemetryQuerySchema = exports.ingestTelemetrySchema = exports.severitySchema = void 0;
const zod_1 = require("zod");
exports.severitySchema = zod_1.z.enum(["debug", "info", "warn", "error", "fatal"]);
exports.ingestTelemetrySchema = zod_1.z.object({
    deviceId: zod_1.z.string().uuid().optional(),
    eventType: zod_1.z.string().min(2).max(80),
    severity: exports.severitySchema.default("info"),
    message: zod_1.z.string().min(2).max(3000),
    errorCode: zod_1.z.string().max(50).optional(),
    context: zod_1.z.record(zod_1.z.unknown()).default({})
});
exports.telemetryQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    eventType: zod_1.z.string().optional(),
    severity: exports.severitySchema.optional(),
    userId: zod_1.z.string().uuid().optional(),
    deviceId: zod_1.z.string().uuid().optional()
});
