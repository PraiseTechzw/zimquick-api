import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { BundlesController } from "./bundles.controller";
import { bundleFilterSchema, bundleIdParamSchema, createBundleSchema, updateBundleSchema } from "./bundles.validation";

const router = Router();

router.get("/public", validateQuery(bundleFilterSchema), BundlesController.publicList);
router.get("/admin", requireAuth, requireRole("admin"), validateQuery(bundleFilterSchema), BundlesController.adminList);
router.post("/admin", requireAuth, requireRole("admin"), validateBody(createBundleSchema), BundlesController.create);
router.patch("/admin/:id", requireAuth, requireRole("admin"), validateParams(bundleIdParamSchema), validateBody(updateBundleSchema), BundlesController.update);
router.delete("/admin/:id", requireAuth, requireRole("admin"), validateParams(bundleIdParamSchema), BundlesController.disable);

export default router;
