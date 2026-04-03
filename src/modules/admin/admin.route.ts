import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { AdminController } from "./admin.controller";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/summary", AdminController.summary);
router.get("/transactions/volume", AdminController.volume);
router.get("/transactions/failure-rate", AdminController.failures);
router.get("/operators/top", AdminController.operators);
router.get("/failures/reasons", AdminController.failureReasons);
router.get("/bundles/usage", AdminController.bundleUsage);
router.get("/users/active", AdminController.activeUsers);

export default router;
