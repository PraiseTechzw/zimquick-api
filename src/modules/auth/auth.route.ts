import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authRateLimiter } from "../../middleware/rateLimit";
import { validateBody } from "../../middleware/validate";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  logoutSchema,
  refreshSchema,
  registerSchema,
  resetPasswordSchema
} from "./auth.validation";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.post("/register", authRateLimiter, validateBody(registerSchema), asyncHandler(AuthController.register));
router.post("/login", authRateLimiter, validateBody(loginSchema), asyncHandler(AuthController.login));
router.post("/refresh", authRateLimiter, validateBody(refreshSchema), asyncHandler(AuthController.refreshToken));
router.post("/logout", authRateLimiter, validateBody(logoutSchema), asyncHandler(AuthController.logout));
router.get("/me", requireAuth, asyncHandler(AuthController.me));
router.post("/change-password", requireAuth, authRateLimiter, validateBody(changePasswordSchema), asyncHandler(AuthController.changePassword));
router.post("/forgot-password", authRateLimiter, validateBody(forgotPasswordSchema), asyncHandler(AuthController.forgotPassword));
router.post("/reset-password", authRateLimiter, validateBody(resetPasswordSchema), asyncHandler(AuthController.resetPassword));

export default router;
