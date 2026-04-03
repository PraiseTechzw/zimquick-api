import { NextFunction, Request, Response } from "express";
import { ZodTypeAny } from "zod";

export const validateBody = (schema: ZodTypeAny) => (req: Request, _res: Response, next: NextFunction): void => {
  req.body = schema.parse(req.body);
  next();
};

export const validateQuery = (schema: ZodTypeAny) => (req: Request, _res: Response, next: NextFunction): void => {
  req.query = schema.parse(req.query);
  next();
};

export const validateParams = (schema: ZodTypeAny) => (req: Request, _res: Response, next: NextFunction): void => {
  req.params = schema.parse(req.params);
  next();
};
