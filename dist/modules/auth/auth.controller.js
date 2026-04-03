"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const response_1 = require("../../utils/response");
const auth_service_1 = require("./auth.service");
exports.AuthController = {
    register: async (req, res) => {
        const data = await auth_service_1.AuthService.register(req.body);
        return (0, response_1.sendSuccess)(res, "Registration successful", data, 201);
    },
    login: async (req, res) => {
        const data = await auth_service_1.AuthService.login({
            ...req.body,
            ipAddress: req.ip,
            userAgent: req.headers["user-agent"]
        });
        return (0, response_1.sendSuccess)(res, "Login successful", data);
    },
    refreshToken: async (req, res) => {
        const data = await auth_service_1.AuthService.refreshToken(req.body.refreshToken);
        return (0, response_1.sendSuccess)(res, "Token refreshed", data);
    },
    logout: async (req, res) => {
        const data = await auth_service_1.AuthService.logout(req.body.refreshToken, req.user?.id);
        return (0, response_1.sendSuccess)(res, "Logout successful", data);
    },
    me: async (req, res) => {
        const data = await auth_service_1.AuthService.getCurrentUser(req.user.id);
        return (0, response_1.sendSuccess)(res, "Current user fetched", data);
    },
    changePassword: async (req, res) => {
        const data = await auth_service_1.AuthService.changePassword(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Password changed", data);
    },
    forgotPassword: async (req, res) => {
        const data = await auth_service_1.AuthService.forgotPassword(req.body.email);
        return (0, response_1.sendSuccess)(res, "If the email exists, reset instructions have been generated", data);
    },
    resetPassword: async (req, res) => {
        const data = await auth_service_1.AuthService.resetPassword(req.body);
        return (0, response_1.sendSuccess)(res, "Password reset successful", data);
    }
};
