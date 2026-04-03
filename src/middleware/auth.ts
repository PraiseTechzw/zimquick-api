import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../config/jwt";
import { AppError } from "../utils/errors";

export const requireAuth = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    throw new AppError("Unauthorized", 401);
  }

  const token = authHeader.slice("Bearer ".length);
  const payload = verifyAccessToken(token);
  req.user = {
    id: payload.sub,
    role: payload.role,
    tokenVersion: payload.tokenVersion
  };
  next();
};

export const requireRole = (role: "user" | "admin") => (req: Request, _res: Response, next: NextFunction): void => {
  if (!req.user) {
    throw new AppError("Unauthorized", 401);
  }
  if (req.user.role !== role) {
    throw new AppError("Forbidden", 403);
  }
  next();
};
