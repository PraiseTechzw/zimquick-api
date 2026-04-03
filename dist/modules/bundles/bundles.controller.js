"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BundlesController = void 0;
const response_1 = require("../../utils/response");
const bundles_service_1 = require("./bundles.service");
exports.BundlesController = {
    publicList: async (req, res) => {
        const data = await bundles_service_1.BundlesService.listPublic(req.query);
        return (0, response_1.sendSuccess)(res, "Bundles fetched", data);
    },
    adminList: async (req, res) => {
        const data = await bundles_service_1.BundlesService.listAdmin(req.query);
        return (0, response_1.sendSuccess)(res, "Bundles fetched", data);
    },
    create: async (req, res) => {
        const data = await bundles_service_1.BundlesService.create(req.body);
        return (0, response_1.sendSuccess)(res, "Bundle created", data, 201);
    },
    update: async (req, res) => {
        const data = await bundles_service_1.BundlesService.update(req.params.id, req.body);
        return (0, response_1.sendSuccess)(res, "Bundle updated", data);
    },
    disable: async (req, res) => {
        const data = await bundles_service_1.BundlesService.disable(req.params.id);
        return (0, response_1.sendSuccess)(res, "Bundle disabled", data);
    }
};
