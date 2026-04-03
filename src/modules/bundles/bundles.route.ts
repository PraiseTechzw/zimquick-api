import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { BundlesController } from "./bundles.controller";
import { bundleFilterSchema, bundleIdParamSchema, createBundleSchema, updateBundleSchema } from "./bundles.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.get("/public", validateQuery(bundleFilterSchema), asyncHandler(BundlesController.publicList));
router.get("/admin", requireAuth, requireRole("admin"), validateQuery(bundleFilterSchema), asyncHandler(BundlesController.adminList));
router.post("/admin", requireAuth, requireRole("admin"), validateBody(createBundleSchema), asyncHandler(BundlesController.create));
router.patch("/admin/:id", requireAuth, requireRole("admin"), validateParams(bundleIdParamSchema), validateBody(updateBundleSchema), asyncHandler(BundlesController.update));
router.delete("/admin/:id", requireAuth, requireRole("admin"), validateParams(bundleIdParamSchema), asyncHandler(BundlesController.disable));

export default router;
