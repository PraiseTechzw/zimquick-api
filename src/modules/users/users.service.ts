import { AppError } from "../../utils/errors";
import { UsersRepository } from "./users.repository";

const toProfileDto = (user: Awaited<ReturnType<typeof UsersRepository.findById>>) => {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    country: user.country,
    preferredCurrency: user.preferredCurrency,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    lastLoginAt: user.lastLoginAt
  };
};

export const UsersService = {
  getProfile: async (userId: string) => {
    const user = await UsersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    return toProfileDto(user);
  },

  updateProfile: async (userId: string, input: Partial<{ fullName: string; phoneNumber: string; country: string; preferredCurrency: string; avatarUrl: string | null }>) => {
    const user = await UsersRepository.updateById(userId, input);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    return toProfileDto(user);
  }
};
