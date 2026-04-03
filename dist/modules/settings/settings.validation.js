"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSettingsSchema = void 0;
const zod_1 = require("zod");
exports.updateSettingsSchema = zod_1.z.object({
    darkMode: zod_1.z.boolean().optional(),
    notificationsEnabled: zod_1.z.boolean().optional(),
    biometricEnabled: zod_1.z.boolean().optional(),
    defaultSimSlot: zod_1.z.coerce.number().int().min(1).max(4).optional(),
    preferredOperator: zod_1.z.string().max(40).optional().nullable(),
    lowDataMode: zod_1.z.boolean().optional(),
    language: zod_1.z.string().min(2).max(10).optional(),
    quickActionsOrder: zod_1.z.array(zod_1.z.string().max(40)).max(20).optional()
});
