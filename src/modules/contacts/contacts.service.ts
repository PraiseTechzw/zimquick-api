import { AppError } from "../../utils/errors";
import { ContactsRepository } from "./contacts.repository";

export const ContactsService = {
  create: async (userId: string, input: Parameters<typeof ContactsRepository.create>[1]) => ContactsRepository.create(userId, input),

  list: async (userId: string) => ContactsRepository.list(userId),

  update: async (id: string, userId: string, input: Parameters<typeof ContactsRepository.update>[2]) => {
    const row = await ContactsRepository.update(id, userId, input);
    if (!row) {
      throw new AppError("Contact not found", 404);
    }
    return row;
  },

  remove: async (id: string, userId: string) => {
    const row = await ContactsRepository.remove(id, userId);
    if (!row) {
      throw new AppError("Contact not found", 404);
    }
    return row;
  },

  toggleFavorite: async (id: string, userId: string, value: boolean) => {
    const row = await ContactsRepository.update(id, userId, { isFavorite: value });
    if (!row) {
      throw new AppError("Contact not found", 404);
    }
    return row;
  },

  recent: async (userId: string, limit: number) => ContactsRepository.recent(userId, limit)
};
