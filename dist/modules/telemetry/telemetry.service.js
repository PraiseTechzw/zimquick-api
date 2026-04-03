"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelemetryService = void 0;
const telemetry_repository_1 = require("./telemetry.repository");
exports.TelemetryService = {
    ingest: async (input) => {
        return telemetry_repository_1.TelemetryRepository.create({
            ...input,
            context: input.context ?? {}
        });
    },
    list: telemetry_repository_1.TelemetryRepository.list
};
