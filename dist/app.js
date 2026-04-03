"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("./config/env");
const cors_2 = require("./config/cors");
const rateLimit_1 = require("./middleware/rateLimit");
const requestLogger_1 = require("./middleware/requestLogger");
const errorHandler_1 = require("./middleware/errorHandler");
const notFound_1 = require("./middleware/notFound");
const routes_1 = __importDefault(require("./routes"));
exports.app = (0, express_1.default)();
exports.app.use(requestLogger_1.requestLogger);
exports.app.use((0, helmet_1.default)());
exports.app.use((0, cors_1.default)({ origin: cors_2.allowedOrigins, credentials: true }));
exports.app.use(express_1.default.json({ limit: env_1.env.REQUEST_BODY_LIMIT }));
exports.app.use(express_1.default.urlencoded({ extended: true, limit: env_1.env.REQUEST_BODY_LIMIT }));
exports.app.use(rateLimit_1.apiRateLimiter);
exports.app.get("/health", (_req, res) => {
    res.status(200).json({ success: true, message: "OK", data: { uptime: process.uptime() } });
});
exports.app.use("/api/v1", routes_1.default);
exports.app.use(notFound_1.notFoundHandler);
exports.app.use(errorHandler_1.errorHandler);
