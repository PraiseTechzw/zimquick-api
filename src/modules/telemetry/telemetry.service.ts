import { TelemetryRepository } from "./telemetry.repository";

export const TelemetryService = {
  ingest: async (
    input: {
      userId?: string;
      deviceId?: string;
      eventType: string;
      severity: "debug" | "info" | "warn" | "error" | "fatal";
      message: string;
      errorCode?: string;
      context?: Record<string, unknown>;
    }
  ) => {
    return TelemetryRepository.create({
      ...input,
      context: input.context ?? {}
    });
  },

  list: TelemetryRepository.list
};
