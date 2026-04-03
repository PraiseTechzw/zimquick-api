"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const response_1 = require("../../utils/response");
const admin_service_1 = require("./admin.service");
exports.AdminController = {
    summary: async (_req, res) => (0, response_1.sendSuccess)(res, "Admin summary fetched", await admin_service_1.AdminService.dashboardSummary()),
    volume: async (_req, res) => (0, response_1.sendSuccess)(res, "Transaction volume summary fetched", await admin_service_1.AdminService.transactionVolumeSummary()),
    failures: async (_req, res) => (0, response_1.sendSuccess)(res, "Failure rate summary fetched", await admin_service_1.AdminService.failureRateSummary()),
    operators: async (_req, res) => (0, response_1.sendSuccess)(res, "Top operators fetched", await admin_service_1.AdminService.topOperators()),
    failureReasons: async (_req, res) => (0, response_1.sendSuccess)(res, "Common failure reasons fetched", await admin_service_1.AdminService.commonFailureReasons()),
    bundleUsage: async (_req, res) => (0, response_1.sendSuccess)(res, "Bundle usage stats fetched", await admin_service_1.AdminService.bundleUsageStats()),
    activeUsers: async (_req, res) => (0, response_1.sendSuccess)(res, "Active users stats fetched", await admin_service_1.AdminService.activeUsers())
};
