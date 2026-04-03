"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelemetryController = void 0;
const response_1 = require("../../utils/response");
const telemetry_service_1 = require("./telemetry.service");
exports.TelemetryController = {
    ingest: async (req, res) => {
        const data = await telemetry_service_1.TelemetryService.ingest({
            ...req.body,
            userId: req.user?.id
        });
        return (0, response_1.sendSuccess)(res, "Telemetry ingested", data, 201);
    },
    adminList: async (req, res) => {
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 20);
        const data = await telemetry_service_1.TelemetryService.list(page, limit, {
            eventType: req.query.eventType,
            severity: req.query.severity,
            userId: req.query.userId,
            deviceId: req.query.deviceId
        });
        return (0, response_1.sendSuccess)(res, "Telemetry events fetched", data.rows, 200, {
            page,
            limit,
            total: data.total,
            totalPages: Math.ceil(data.total / limit)
        });
    }
};
