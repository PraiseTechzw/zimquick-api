"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const response_1 = require("../../utils/response");
const users_service_1 = require("./users.service");
exports.UsersController = {
    getProfile: async (req, res) => {
        const data = await users_service_1.UsersService.getProfile(req.user.id);
        return (0, response_1.sendSuccess)(res, "Profile fetched", data);
    },
    updateProfile: async (req, res) => {
        const data = await users_service_1.UsersService.updateProfile(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Profile updated", data);
    }
};
