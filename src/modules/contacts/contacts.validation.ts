import { z } from "zod";

export const createContactSchema = z.object({
  contactName: z.string().min(2).max(120),
  phoneNumber: z.string().min(7).max(20),
  networkProvider: z.string().max(40).optional(),
  isFavorite: z.boolean().default(false)
});

export const updateContactSchema = createContactSchema.partial();

export const contactParamSchema = z.object({ id: z.string().uuid() });

export const recentContactsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(10)
});
