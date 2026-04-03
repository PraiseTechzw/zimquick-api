import { Router } from "express";
import { ActivityController } from "./activity.controller";
import { requireAuth } from "../../middleware/auth";
import { validateQuery } from "../../middleware/validate";
import { activityQuerySchema } from "./activity.validation";

const router = Router();

router.get("/", requireAuth, validateQuery(activityQuerySchema), ActivityController.list);

export default router;
