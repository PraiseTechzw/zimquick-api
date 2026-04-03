import { Router } from "express";
import { UsersController } from "./users.controller";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { updateProfileSchema } from "./users.validation";

const router = Router();

router.get("/me", requireAuth, UsersController.getProfile);
router.patch("/me", requireAuth, validateBody(updateProfileSchema), UsersController.updateProfile);

export default router;
