import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { TelemetryService } from "./telemetry.service";

export const TelemetryController = {
  ingest: async (req: Request, res: Response) => {
    const data = await TelemetryService.ingest({
      ...req.body,
      userId: req.user?.id
    });
    return sendSuccess(res, "Telemetry ingested", data, 201);
  },

  adminList: async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);

    const data = await TelemetryService.list(page, limit, {
      eventType: req.query.eventType as string | undefined,
      severity: req.query.severity as string | undefined,
      userId: req.query.userId as string | undefined,
      deviceId: req.query.deviceId as string | undefined
    });

    return sendSuccess(res, "Telemetry events fetched", data.rows, 200, {
      page,
      limit,
      total: data.total,
      totalPages: Math.ceil(data.total / limit)
    });
  }
};
