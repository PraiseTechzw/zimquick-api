import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { SettingsService } from "./settings.service";

export const SettingsController = {
  get: async (req: Request, res: Response) => {
    const data = await SettingsService.get(req.user!.id);
    return sendSuccess(res, "Settings fetched", data);
  },

  update: async (req: Request, res: Response) => {
    const data = await SettingsService.update(req.user!.id, req.body);
    return sendSuccess(res, "Settings updated", data);
  }
};
