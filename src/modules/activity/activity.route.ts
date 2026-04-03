import { Router } from "express";
import { ActivityController } from "./activity.controller";
import { requireAuth } from "../../middleware/auth";
import { validateQuery } from "../../middleware/validate";
import { activityQuerySchema } from "./activity.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.get("/", requireAuth, validateQuery(activityQuerySchema), asyncHandler(ActivityController.list));

export default router;
