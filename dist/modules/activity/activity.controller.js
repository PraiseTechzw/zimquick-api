"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityController = void 0;
const activity_service_1 = require("./activity.service");
const response_1 = require("../../utils/response");
exports.ActivityController = {
    list: async (req, res) => {
        const userId = req.user.id;
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 20);
        const result = await activity_service_1.ActivityService.getHistory(userId, page, limit);
        return (0, response_1.sendSuccess)(res, "Activity history fetched", result.rows, 200, {
            page,
            limit,
            total: result.total,
            totalPages: Math.ceil(result.total / limit)
        });
    }
};
