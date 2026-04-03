import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { AdminService } from "./admin.service";

export const AdminController = {
  summary: async (_req: Request, res: Response) => sendSuccess(res, "Admin summary fetched", await AdminService.dashboardSummary()),
  volume: async (_req: Request, res: Response) => sendSuccess(res, "Transaction volume summary fetched", await AdminService.transactionVolumeSummary()),
  failures: async (_req: Request, res: Response) => sendSuccess(res, "Failure rate summary fetched", await AdminService.failureRateSummary()),
  operators: async (_req: Request, res: Response) => sendSuccess(res, "Top operators fetched", await AdminService.topOperators()),
  failureReasons: async (_req: Request, res: Response) => sendSuccess(res, "Common failure reasons fetched", await AdminService.commonFailureReasons()),
  bundleUsage: async (_req: Request, res: Response) => sendSuccess(res, "Bundle usage stats fetched", await AdminService.bundleUsageStats()),
  activeUsers: async (_req: Request, res: Response) => sendSuccess(res, "Active users stats fetched", await AdminService.activeUsers())
};
