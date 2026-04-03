import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { TransactionsController } from "./transactions.controller";
import { createIntentSchema, listTransactionsQuerySchema, transactionIdParamSchema, updateStatusSchema } from "./transactions.validation";

const router = Router();

router.post("/", requireAuth, validateBody(createIntentSchema), TransactionsController.createIntent);
router.get("/", requireAuth, validateQuery(listTransactionsQuerySchema), TransactionsController.list);
router.get("/:id", requireAuth, validateParams(transactionIdParamSchema), TransactionsController.getOne);
router.patch("/:id/status", requireAuth, validateParams(transactionIdParamSchema), validateBody(updateStatusSchema), TransactionsController.updateStatus);
router.post("/:id/retry", requireAuth, validateParams(transactionIdParamSchema), TransactionsController.retry);

export default router;
