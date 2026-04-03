"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const errors_1 = require("../utils/errors");
const logger_1 = require("../config/logger");
const errorHandler = (err, req, res, _next) => {
    if (err instanceof zod_1.ZodError) {
        req.log?.warn({ issues: err.issues }, "Validation failed");
        return res.status(422).json({
            success: false,
            message: "Validation failed",
            data: err.issues
        });
    }
    if (err instanceof errors_1.AppError) {
        req.log?.warn({ err }, "Application error");
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            data: err.details ?? null
        });
    }
    logger_1.logger.error({ err, method: req.method, path: req.path }, "Unhandled exception");
    return res.status(500).json({
        success: false,
        message: "Internal server error",
        data: null
    });
};
exports.errorHandler = errorHandler;
