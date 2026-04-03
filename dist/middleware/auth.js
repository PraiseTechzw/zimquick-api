"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = exports.requireAuth = void 0;
const jwt_1 = require("../config/jwt");
const errors_1 = require("../utils/errors");
const requireAuth = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        throw new errors_1.AppError("Unauthorized", 401);
    }
    const token = authHeader.slice("Bearer ".length);
    const payload = (0, jwt_1.verifyAccessToken)(token);
    req.user = {
        id: payload.sub,
        role: payload.role,
        tokenVersion: payload.tokenVersion
    };
    next();
};
exports.requireAuth = requireAuth;
const requireRole = (role) => (req, _res, next) => {
    if (!req.user) {
        throw new errors_1.AppError("Unauthorized", 401);
    }
    if (req.user.role !== role) {
        throw new errors_1.AppError("Forbidden", 403);
    }
    next();
};
exports.requireRole = requireRole;
