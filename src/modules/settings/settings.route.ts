import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { SettingsController } from "./settings.controller";
import { updateSettingsSchema } from "./settings.validation";

const router = Router();

router.get("/", requireAuth, SettingsController.get);
router.patch("/", requireAuth, validateBody(updateSettingsSchema), SettingsController.update);

export default router;
