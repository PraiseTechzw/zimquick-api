import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { BundlesService } from "./bundles.service";

export const BundlesController = {
  publicList: async (req: Request, res: Response) => {
    const data = await BundlesService.listPublic(req.query as any);
    return sendSuccess(res, "Bundles fetched", data);
  },

  adminList: async (req: Request, res: Response) => {
    const data = await BundlesService.listAdmin(req.query as any);
    return sendSuccess(res, "Bundles fetched", data);
  },

  create: async (req: Request, res: Response) => {
    const data = await BundlesService.create(req.body);
    return sendSuccess(res, "Bundle created", data, 201);
  },

  update: async (req: Request, res: Response) => {
    const data = await BundlesService.update(req.params.id, req.body);
    return sendSuccess(res, "Bundle updated", data);
  },

  disable: async (req: Request, res: Response) => {
    const data = await BundlesService.disable(req.params.id);
    return sendSuccess(res, "Bundle disabled", data);
  }
};
