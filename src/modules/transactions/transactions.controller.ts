import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { TransactionsService } from "./transactions.service";

export const TransactionsController = {
  createIntent: async (req: Request, res: Response) => {
    const data = await TransactionsService.createIntent(req.user!.id, req.body);
    return sendSuccess(res, "Transaction intent created", data, 201);
  },

  updateStatus: async (req: Request, res: Response) => {
    const data = await TransactionsService.updateStatus(req.user!.id, req.params.id, req.body);
    return sendSuccess(res, "Transaction intent updated", data);
  },

  getOne: async (req: Request, res: Response) => {
    const data = await TransactionsService.getOne(req.user!.id, req.params.id);
    return sendSuccess(res, "Transaction intent fetched", data);
  },

  list: async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);

    const data = await TransactionsService.listHistory(req.user!.id, page, limit, {
      status: req.query.status as string | undefined,
      operationType: req.query.operationType as string | undefined
    });

    return sendSuccess(res, "Transaction history fetched", data.rows, 200, {
      page,
      limit,
      total: data.total,
      totalPages: Math.ceil(data.total / limit)
    });
  },

  retry: async (req: Request, res: Response) => {
    const data = await TransactionsService.retryAsNew(req.user!.id, req.params.id);
    return sendSuccess(res, "Retry transaction intent created", data, 201);
  }
};
