import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { ContactsController } from "./contacts.controller";
import { contactParamSchema, createContactSchema, recentContactsQuerySchema, updateContactSchema } from "./contacts.validation";
import { asyncHandler } from "../../utils/asyncHandler";

const router = Router();

router.post("/", requireAuth, validateBody(createContactSchema), asyncHandler(ContactsController.create));
router.get("/", requireAuth, asyncHandler(ContactsController.list));
router.get("/recent", requireAuth, validateQuery(recentContactsQuerySchema), asyncHandler(ContactsController.recent));
router.patch("/:id", requireAuth, validateParams(contactParamSchema), validateBody(updateContactSchema), asyncHandler(ContactsController.update));
router.patch("/:id/favorite", requireAuth, validateParams(contactParamSchema), asyncHandler(ContactsController.favorite));
router.delete("/:id", requireAuth, validateParams(contactParamSchema), asyncHandler(ContactsController.remove));

export default router;
