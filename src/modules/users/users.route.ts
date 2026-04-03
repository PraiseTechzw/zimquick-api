import { Router } from "express";
import { UsersController } from "./users.controller";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { updateProfileSchema } from "./users.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.get("/me", requireAuth, asyncHandler(UsersController.getProfile));
router.patch("/me", requireAuth, validateBody(updateProfileSchema), asyncHandler(UsersController.updateProfile));

export default router;
