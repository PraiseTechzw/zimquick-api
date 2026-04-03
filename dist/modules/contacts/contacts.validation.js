"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recentContactsQuerySchema = exports.contactParamSchema = exports.updateContactSchema = exports.createContactSchema = void 0;
const zod_1 = require("zod");
exports.createContactSchema = zod_1.z.object({
    contactName: zod_1.z.string().min(2).max(120),
    phoneNumber: zod_1.z.string().min(7).max(20),
    networkProvider: zod_1.z.string().max(40).optional(),
    isFavorite: zod_1.z.boolean().default(false)
});
exports.updateContactSchema = exports.createContactSchema.partial();
exports.contactParamSchema = zod_1.z.object({ id: zod_1.z.string().uuid() });
exports.recentContactsQuerySchema = zod_1.z.object({
    limit: zod_1.z.coerce.number().int().min(1).max(50).default(10)
});
