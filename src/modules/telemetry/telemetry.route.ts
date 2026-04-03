import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { validateBody, validateQuery } from "../../middleware/validate";
import { TelemetryController } from "./telemetry.controller";
import { ingestTelemetrySchema, telemetryQuerySchema } from "./telemetry.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.post("/ingest", validateBody(ingestTelemetrySchema), asyncHandler(TelemetryController.ingest));
router.get("/admin", requireAuth, requireRole("admin"), validateQuery(telemetryQuerySchema), asyncHandler(TelemetryController.adminList));

export default router;
