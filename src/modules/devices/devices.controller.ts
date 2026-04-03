import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { DevicesService } from "./devices.service";

export const DevicesController = {
  register: async (req: Request, res: Response) => {
    const data = await DevicesService.register(req.user!.id, req.body);
    return sendSuccess(res, "Device registered", data, 201);
  },

  list: async (req: Request, res: Response) => {
    const data = await DevicesService.list(req.user!.id);
    return sendSuccess(res, "Devices fetched", data);
  },

  update: async (req: Request, res: Response) => {
    const data = await DevicesService.update(req.params.id, req.user!.id, req.body);
    return sendSuccess(res, "Device updated", data);
  },

  revoke: async (req: Request, res: Response) => {
    const data = await DevicesService.revoke(req.params.id, req.user!.id);
    return sendSuccess(res, "Device revoked", data);
  }
};
