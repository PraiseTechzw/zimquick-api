import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { AdminController } from "./admin.controller";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/summary", asyncHandler(AdminController.summary));
router.get("/transactions/volume", asyncHandler(AdminController.volume));
router.get("/transactions/failure-rate", asyncHandler(AdminController.failures));
router.get("/operators/top", asyncHandler(AdminController.operators));
router.get("/failures/reasons", asyncHandler(AdminController.failureReasons));
router.get("/bundles/usage", asyncHandler(AdminController.bundleUsage));
router.get("/users/active", asyncHandler(AdminController.activeUsers));

export default router;
