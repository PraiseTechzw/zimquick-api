"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsService = void 0;
const errors_1 = require("../../utils/errors");
const settings_repository_1 = require("./settings.repository");
exports.SettingsService = {
    get: async (userId) => {
        const row = await settings_repository_1.SettingsRepository.getByUserId(userId);
        if (!row) {
            throw new errors_1.AppError("Settings not found", 404);
        }
        return row;
    },
    update: async (userId, input) => {
        const row = await settings_repository_1.SettingsRepository.updateByUserId(userId, input);
        if (!row) {
            throw new errors_1.AppError("Settings not found", 404);
        }
        return row;
    }
};
