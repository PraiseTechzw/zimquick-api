import { AppError } from "../../utils/errors";
import { ActivityService } from "../activity/activity.service";
import { DevicesRepository } from "./devices.repository";

export const DevicesService = {
  register: async (userId: string, input: Parameters<typeof DevicesRepository.upsert>[1]) => {
    const device = await DevicesRepository.upsert(userId, input);
    await ActivityService.log({ userId, action: "Login from new device", category: "device", context: { deviceId: device.id } });
    return device;
  },

  list: async (userId: string) => DevicesRepository.listByUser(userId),

  update: async (id: string, userId: string, input: Partial<Parameters<typeof DevicesRepository.upsert>[1]>) => {
    const updated = await DevicesRepository.updateOwned(id, userId, input);
    if (!updated) {
      throw new AppError("Device not found", 404);
    }
    return updated;
  },

  revoke: async (id: string, userId: string) => {
    const revoked = await DevicesRepository.revoke(id, userId);
    if (!revoked) {
      throw new AppError("Device not found", 404);
    }
    return revoked;
  }
};
