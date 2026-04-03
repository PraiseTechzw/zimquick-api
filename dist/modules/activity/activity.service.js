"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityService = void 0;
const activity_repository_1 = require("./activity.repository");
exports.ActivityService = {
    log: activity_repository_1.ActivityRepository.create,
    getHistory: async (userId, page, limit) => {
        return activity_repository_1.ActivityRepository.listByUser(userId, page, limit);
    }
};
