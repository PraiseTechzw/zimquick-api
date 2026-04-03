import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { ContactsService } from "./contacts.service";

export const ContactsController = {
  create: async (req: Request, res: Response) => {
    const data = await ContactsService.create(req.user!.id, req.body);
    return sendSuccess(res, "Contact created", data, 201);
  },

  list: async (req: Request, res: Response) => {
    const data = await ContactsService.list(req.user!.id);
    return sendSuccess(res, "Contacts fetched", data);
  },

  update: async (req: Request, res: Response) => {
    const data = await ContactsService.update(req.params.id, req.user!.id, req.body);
    return sendSuccess(res, "Contact updated", data);
  },

  remove: async (req: Request, res: Response) => {
    const data = await ContactsService.remove(req.params.id, req.user!.id);
    return sendSuccess(res, "Contact deleted", data);
  },

  favorite: async (req: Request, res: Response) => {
    const data = await ContactsService.toggleFavorite(req.params.id, req.user!.id, Boolean(req.body.isFavorite));
    return sendSuccess(res, "Contact favorite updated", data);
  },

  recent: async (req: Request, res: Response) => {
    const limit = Number(req.query.limit ?? 10);
    const data = await ContactsService.recent(req.user!.id, limit);
    return sendSuccess(res, "Recent contacts fetched", data);
  }
};
