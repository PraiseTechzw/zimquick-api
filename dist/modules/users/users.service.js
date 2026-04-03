"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const errors_1 = require("../../utils/errors");
const users_repository_1 = require("./users.repository");
const toProfileDto = (user) => {
    if (!user) {
        return null;
    }
    return {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        country: user.country,
        preferredCurrency: user.preferredCurrency,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        lastLoginAt: user.lastLoginAt
    };
};
exports.UsersService = {
    getProfile: async (userId) => {
        const user = await users_repository_1.UsersRepository.findById(userId);
        if (!user) {
            throw new errors_1.AppError("User not found", 404);
        }
        return toProfileDto(user);
    },
    updateProfile: async (userId, input) => {
        const user = await users_repository_1.UsersRepository.updateById(userId, input);
        if (!user) {
            throw new errors_1.AppError("User not found", 404);
        }
        return toProfileDto(user);
    }
};
