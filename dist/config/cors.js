"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allowedOrigins = void 0;
const env_1 = require("./env");
exports.allowedOrigins = env_1.env.CORS_ORIGINS.split(",")
    .map((o) => o.trim())
    .filter(Boolean);
