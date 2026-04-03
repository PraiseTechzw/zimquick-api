"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsController = void 0;
const response_1 = require("../../utils/response");
const contacts_service_1 = require("./contacts.service");
exports.ContactsController = {
    create: async (req, res) => {
        const data = await contacts_service_1.ContactsService.create(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Contact created", data, 201);
    },
    list: async (req, res) => {
        const data = await contacts_service_1.ContactsService.list(req.user.id);
        return (0, response_1.sendSuccess)(res, "Contacts fetched", data);
    },
    update: async (req, res) => {
        const data = await contacts_service_1.ContactsService.update(req.params.id, req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Contact updated", data);
    },
    remove: async (req, res) => {
        const data = await contacts_service_1.ContactsService.remove(req.params.id, req.user.id);
        return (0, response_1.sendSuccess)(res, "Contact deleted", data);
    },
    favorite: async (req, res) => {
        const data = await contacts_service_1.ContactsService.toggleFavorite(req.params.id, req.user.id, Boolean(req.body.isFavorite));
        return (0, response_1.sendSuccess)(res, "Contact favorite updated", data);
    },
    recent: async (req, res) => {
        const limit = Number(req.query.limit ?? 10);
        const data = await contacts_service_1.ContactsService.recent(req.user.id, limit);
        return (0, response_1.sendSuccess)(res, "Recent contacts fetched", data);
    }
};
