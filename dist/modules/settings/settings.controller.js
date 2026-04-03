"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsController = void 0;
const response_1 = require("../../utils/response");
const settings_service_1 = require("./settings.service");
exports.SettingsController = {
    get: async (req, res) => {
        const data = await settings_service_1.SettingsService.get(req.user.id);
        return (0, response_1.sendSuccess)(res, "Settings fetched", data);
    },
    update: async (req, res) => {
        const data = await settings_service_1.SettingsService.update(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Settings updated", data);
    }
};
