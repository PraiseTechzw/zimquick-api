import { AppError } from "../../utils/errors";
import { BundlesRepository } from "./bundles.repository";

export const BundlesService = {
  listPublic: async (filters: Parameters<typeof BundlesRepository.list>[0]) => {
    return BundlesRepository.list({ ...filters, active: true });
  },

  listAdmin: BundlesRepository.list,

  create: BundlesRepository.create,

  update: async (id: string, input: Parameters<typeof BundlesRepository.update>[1]) => {
    const row = await BundlesRepository.update(id, input);
    if (!row) {
      throw new AppError("Bundle not found", 404);
    }
    return row;
  },

  disable: async (id: string) => {
    const row = await BundlesRepository.disable(id);
    if (!row) {
      throw new AppError("Bundle not found", 404);
    }
    return row;
  }
};
