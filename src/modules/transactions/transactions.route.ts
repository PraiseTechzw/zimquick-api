import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { TransactionsController } from "./transactions.controller";
import { createIntentSchema, listTransactionsQuerySchema, transactionIdParamSchema, updateStatusSchema } from "./transactions.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.post("/", requireAuth, validateBody(createIntentSchema), asyncHandler(TransactionsController.createIntent));
router.get("/", requireAuth, validateQuery(listTransactionsQuerySchema), asyncHandler(TransactionsController.list));
router.get("/:id", requireAuth, validateParams(transactionIdParamSchema), asyncHandler(TransactionsController.getOne));
router.patch("/:id/status", requireAuth, validateParams(transactionIdParamSchema), validateBody(updateStatusSchema), asyncHandler(TransactionsController.updateStatus));
router.post("/:id/retry", requireAuth, validateParams(transactionIdParamSchema), asyncHandler(TransactionsController.retry));

export default router;
