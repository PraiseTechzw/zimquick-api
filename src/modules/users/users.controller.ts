import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { UsersService } from "./users.service";

export const UsersController = {
  getProfile: async (req: Request, res: Response) => {
    const data = await UsersService.getProfile(req.user!.id);
    return sendSuccess(res, "Profile fetched", data);
  },

  updateProfile: async (req: Request, res: Response) => {
    const data = await UsersService.updateProfile(req.user!.id, req.body);
    return sendSuccess(res, "Profile updated", data);
  }
};
