import { ActivityRepository } from "./activity.repository";

export const ActivityService = {
  log: ActivityRepository.create,

  getHistory: async (userId: string, page: number, limit: number) => {
    return ActivityRepository.listByUser(userId, page, limit);
  }
};
