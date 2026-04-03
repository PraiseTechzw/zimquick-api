import { Response } from "express";

export const sendSuccess = <T>(res: Response, message: string, data: T, status = 200, meta?: Record<string, unknown>): Response => {
  return res.status(status).json({
    success: true,
    message,
    data,
    ...(meta ? { meta } : {})
  });
};

export const sendError = (res: Response, message: string, status = 400, data: Record<string, unknown> | null = null): Response => {
  return res.status(status).json({
    success: false,
    message,
    data
  });
};
