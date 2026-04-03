"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendError = exports.sendSuccess = void 0;
const sendSuccess = (res, message, data, status = 200, meta) => {
    return res.status(status).json({
        success: true,
        message,
        data,
        ...(meta ? { meta } : {})
    });
};
exports.sendSuccess = sendSuccess;
const sendError = (res, message, status = 400, data = null) => {
    return res.status(status).json({
        success: false,
        message,
        data
    });
};
exports.sendError = sendError;
