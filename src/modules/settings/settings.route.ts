import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { SettingsController } from "./settings.controller";
import { updateSettingsSchema } from "./settings.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.get("/", requireAuth, asyncHandler(SettingsController.get));
router.patch("/", requireAuth, validateBody(updateSettingsSchema), asyncHandler(SettingsController.update));

export default router;
