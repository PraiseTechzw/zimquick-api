import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams } from "../../middleware/validate";
import { DevicesController } from "./devices.controller";
import { deviceIdParamSchema, registerDeviceSchema, updateDeviceSchema } from "./devices.validation";

const router = Router();

router.post("/", requireAuth, validateBody(registerDeviceSchema), DevicesController.register);
router.get("/", requireAuth, DevicesController.list);
router.patch("/:id", requireAuth, validateParams(deviceIdParamSchema), validateBody(updateDeviceSchema), DevicesController.update);
router.delete("/:id", requireAuth, validateParams(deviceIdParamSchema), DevicesController.revoke);

export default router;
