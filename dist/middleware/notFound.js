"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = void 0;
const notFoundHandler = (req, res) => {
    return res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`,
        data: null
    });
};
exports.notFoundHandler = notFoundHandler;
