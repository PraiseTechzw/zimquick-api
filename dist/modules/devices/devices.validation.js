"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deviceIdParamSchema = exports.updateDeviceSchema = exports.registerDeviceSchema = void 0;
const zod_1 = require("zod");
exports.registerDeviceSchema = zod_1.z.object({
    deviceId: zod_1.z.string().min(3).max(255),
    deviceName: zod_1.z.string().min(2).max(120),
    manufacturer: zod_1.z.string().min(2).max(120),
    model: zod_1.z.string().min(1).max(120),
    androidVersion: zod_1.z.string().min(1).max(30),
    appVersion: zod_1.z.string().min(1).max(30),
    simCount: zod_1.z.coerce.number().int().min(1).max(4).default(1),
    activeSimSlot: zod_1.z.coerce.number().int().min(1).max(4).optional(),
    pushToken: zod_1.z.string().optional()
});
exports.updateDeviceSchema = exports.registerDeviceSchema.partial().omit({ deviceId: true });
exports.deviceIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid()
});
