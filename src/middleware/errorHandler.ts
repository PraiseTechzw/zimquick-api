import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/errors";
import { logger } from "../config/logger";

export const errorHandler = (err: unknown, req: Request, res: Response, _next: NextFunction): Response => {
  if (err instanceof ZodError) {
    req.log?.warn({ issues: err.issues }, "Validation failed");
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      data: err.issues
    });
  }

  if (err instanceof AppError) {
    req.log?.warn({ err }, "Application error");
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      data: err.details ?? null
    });
  }

  logger.error({ err, method: req.method, path: req.path }, "Unhandled exception");
  return res.status(500).json({
    success: false,
    message: "Internal server error",
    data: null
  });
};
