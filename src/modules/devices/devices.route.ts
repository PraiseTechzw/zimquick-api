import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams } from "../../middleware/validate";
import { DevicesController } from "./devices.controller";
import { deviceIdParamSchema, registerDeviceSchema, updateDeviceSchema } from "./devices.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.post("/", requireAuth, validateBody(registerDeviceSchema), asyncHandler(DevicesController.register));
router.get("/", requireAuth, asyncHandler(DevicesController.list));
router.patch("/:id", requireAuth, validateParams(deviceIdParamSchema), validateBody(updateDeviceSchema), asyncHandler(DevicesController.update));
router.delete("/:id", requireAuth, validateParams(deviceIdParamSchema), asyncHandler(DevicesController.revoke));

export default router;
