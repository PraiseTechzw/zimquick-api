import { AppError } from "../../utils/errors";
import { SettingsRepository } from "./settings.repository";

export const SettingsService = {
  get: async (userId: string) => {
    const row = await SettingsRepository.getByUserId(userId);
    if (!row) {
      throw new AppError("Settings not found", 404);
    }
    return row;
  },

  update: async (userId: string, input: Parameters<typeof SettingsRepository.updateByUserId>[1]) => {
    const row = await SettingsRepository.updateByUserId(userId, input);
    if (!row) {
      throw new AppError("Settings not found", 404);
    }
    return row;
  }
};
