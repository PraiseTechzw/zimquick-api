import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { AuthService } from "./auth.service";

export const AuthController = {
  register: async (req: Request, res: Response) => {
    const data = await AuthService.register(req.body);
    return sendSuccess(res, "Registration successful", data, 201);
  },

  login: async (req: Request, res: Response) => {
    const data = await AuthService.login({
      ...req.body,
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"]
    });
    return sendSuccess(res, "Login successful", data);
  },

  refreshToken: async (req: Request, res: Response) => {
    const data = await AuthService.refreshToken(req.body.refreshToken);
    return sendSuccess(res, "Token refreshed", data);
  },

  logout: async (req: Request, res: Response) => {
    const data = await AuthService.logout(req.body.refreshToken, req.user?.id);
    return sendSuccess(res, "Logout successful", data);
  },

  me: async (req: Request, res: Response) => {
    const data = await AuthService.getCurrentUser(req.user!.id);
    return sendSuccess(res, "Current user fetched", data);
  },

  changePassword: async (req: Request, res: Response) => {
    const data = await AuthService.changePassword(req.user!.id, req.body);
    return sendSuccess(res, "Password changed", data);
  },

  forgotPassword: async (req: Request, res: Response) => {
    const data = await AuthService.forgotPassword(req.body.email);
    return sendSuccess(res, "If the email exists, reset instructions have been generated", data);
  },

  resetPassword: async (req: Request, res: Response) => {
    const data = await AuthService.resetPassword(req.body);
    return sendSuccess(res, "Password reset successful", data);
  }
};
