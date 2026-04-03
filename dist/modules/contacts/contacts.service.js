"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsService = void 0;
const errors_1 = require("../../utils/errors");
const contacts_repository_1 = require("./contacts.repository");
exports.ContactsService = {
    create: async (userId, input) => contacts_repository_1.ContactsRepository.create(userId, input),
    list: async (userId) => contacts_repository_1.ContactsRepository.list(userId),
    update: async (id, userId, input) => {
        const row = await contacts_repository_1.ContactsRepository.update(id, userId, input);
        if (!row) {
            throw new errors_1.AppError("Contact not found", 404);
        }
        return row;
    },
    remove: async (id, userId) => {
        const row = await contacts_repository_1.ContactsRepository.remove(id, userId);
        if (!row) {
            throw new errors_1.AppError("Contact not found", 404);
        }
        return row;
    },
    toggleFavorite: async (id, userId, value) => {
        const row = await contacts_repository_1.ContactsRepository.update(id, userId, { isFavorite: value });
        if (!row) {
            throw new errors_1.AppError("Contact not found", 404);
        }
        return row;
    },
    recent: async (userId, limit) => contacts_repository_1.ContactsRepository.recent(userId, limit)
};
