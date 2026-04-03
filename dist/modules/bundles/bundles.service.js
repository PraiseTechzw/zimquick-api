"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BundlesService = void 0;
const errors_1 = require("../../utils/errors");
const bundles_repository_1 = require("./bundles.repository");
exports.BundlesService = {
    listPublic: async (filters) => {
        return bundles_repository_1.BundlesRepository.list({ ...filters, active: true });
    },
    listAdmin: bundles_repository_1.BundlesRepository.list,
    create: bundles_repository_1.BundlesRepository.create,
    update: async (id, input) => {
        const row = await bundles_repository_1.BundlesRepository.update(id, input);
        if (!row) {
            throw new errors_1.AppError("Bundle not found", 404);
        }
        return row;
    },
    disable: async (id) => {
        const row = await bundles_repository_1.BundlesRepository.disable(id);
        if (!row) {
            throw new errors_1.AppError("Bundle not found", 404);
        }
        return row;
    }
};
