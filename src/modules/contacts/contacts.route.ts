import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody, validateParams, validateQuery } from "../../middleware/validate";
import { ContactsController } from "./contacts.controller";
import { contactParamSchema, createContactSchema, recentContactsQuerySchema, updateContactSchema } from "./contacts.validation";

const router = Router();

router.post("/", requireAuth, validateBody(createContactSchema), ContactsController.create);
router.get("/", requireAuth, ContactsController.list);
router.get("/recent", requireAuth, validateQuery(recentContactsQuerySchema), ContactsController.recent);
router.patch("/:id", requireAuth, validateParams(contactParamSchema), validateBody(updateContactSchema), ContactsController.update);
router.patch("/:id/favorite", requireAuth, validateParams(contactParamSchema), ContactsController.favorite);
router.delete("/:id", requireAuth, validateParams(contactParamSchema), ContactsController.remove);

export default router;
