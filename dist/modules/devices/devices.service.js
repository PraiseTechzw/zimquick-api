"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevicesService = void 0;
const errors_1 = require("../../utils/errors");
const activity_service_1 = require("../activity/activity.service");
const devices_repository_1 = require("./devices.repository");
exports.DevicesService = {
    register: async (userId, input) => {
        const device = await devices_repository_1.DevicesRepository.upsert(userId, input);
        await activity_service_1.ActivityService.log({ userId, action: "Login from new device", category: "device", context: { deviceId: device.id } });
        return device;
    },
    list: async (userId) => devices_repository_1.DevicesRepository.listByUser(userId),
    update: async (id, userId, input) => {
        const updated = await devices_repository_1.DevicesRepository.updateOwned(id, userId, input);
        if (!updated) {
            throw new errors_1.AppError("Device not found", 404);
        }
        return updated;
    },
    revoke: async (id, userId) => {
        const revoked = await devices_repository_1.DevicesRepository.revoke(id, userId);
        if (!revoked) {
            throw new errors_1.AppError("Device not found", 404);
        }
        return revoked;
    }
};
