import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { validateBody, validateQuery } from "../../middleware/validate";
import { TelemetryController } from "./telemetry.controller";
import { ingestTelemetrySchema, telemetryQuerySchema } from "./telemetry.validation";

const router = Router();

router.post("/ingest", validateBody(ingestTelemetrySchema), TelemetryController.ingest);
router.get("/admin", requireAuth, requireRole("admin"), validateQuery(telemetryQuerySchema), TelemetryController.adminList);

export default router;
