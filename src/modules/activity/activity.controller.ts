import { Request, Response } from "express";
import { ActivityService } from "./activity.service";
import { sendSuccess } from "../../utils/response";

export const ActivityController = {
  list: async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);

    const result = await ActivityService.getHistory(userId, page, limit);

    return sendSuccess(res, "Activity history fetched", result.rows, 200, {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit)
    });
  }
};
