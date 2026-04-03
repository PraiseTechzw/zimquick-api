"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevicesController = void 0;
const response_1 = require("../../utils/response");
const devices_service_1 = require("./devices.service");
exports.DevicesController = {
    register: async (req, res) => {
        const data = await devices_service_1.DevicesService.register(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Device registered", data, 201);
    },
    list: async (req, res) => {
        const data = await devices_service_1.DevicesService.list(req.user.id);
        return (0, response_1.sendSuccess)(res, "Devices fetched", data);
    },
    update: async (req, res) => {
        const data = await devices_service_1.DevicesService.update(req.params.id, req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Device updated", data);
    },
    revoke: async (req, res) => {
        const data = await devices_service_1.DevicesService.revoke(req.params.id, req.user.id);
        return (0, response_1.sendSuccess)(res, "Device revoked", data);
    }
};
