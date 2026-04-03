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

const router = Router();

router.post("/register", authRateLimiter, validateBody(registerSchema), AuthController.register);
router.post("/login", authRateLimiter, validateBody(loginSchema), AuthController.login);
router.post("/refresh", authRateLimiter, validateBody(refreshSchema), AuthController.refreshToken);
router.post("/logout", authRateLimiter, validateBody(logoutSchema), AuthController.logout);
router.get("/me", requireAuth, AuthController.me);
router.post("/change-password", requireAuth, authRateLimiter, validateBody(changePasswordSchema), AuthController.changePassword);
router.post("/forgot-password", authRateLimiter, validateBody(forgotPasswordSchema), AuthController.forgotPassword);
router.post("/reset-password", authRateLimiter, validateBody(resetPasswordSchema), AuthController.resetPassword);

export default router;
