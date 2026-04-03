import { v4 as uuidv4 } from "uuid";
import { AppError } from "../../utils/errors";
import { ActivityService } from "../activity/activity.service";
import { TransactionsRepository } from "./transactions.repository";
import { logger } from "../../config/logger";

const activityLabel = (operationType: string, amount?: string | null) => {
  if (operationType === "send_money") return `Sent ${amount ? `$${amount}` : "money"}`;
  if (operationType === "buy_airtime") return `Bought ${amount ? `$${amount}` : ""} airtime`.trim();
  if (operationType === "buy_data") return "Bought data bundle";
  return "Checked balance";
};

export const TransactionsService = {
  createIntent: async (
    userId: string,
    input: {
      deviceId: string;
      operationType: "send_money" | "buy_airtime" | "buy_data" | "check_balance";
      operator: string;
      simSlot?: number;
      recipientNumber?: string;
      amount?: number;
      bundleId?: string;
      clientReference: string;
      metadata?: Record<string, unknown>;
    }
  ) => {
    const row = await TransactionsRepository.create({
      userId,
      deviceId: input.deviceId,
      operationType: input.operationType,
      operator: input.operator,
      simSlot: input.simSlot,
      recipientNumber: input.recipientNumber,
      amount: input.amount?.toFixed(2),
      bundleId: input.bundleId,
      clientReference: input.clientReference,
      serverReference: `ZQ-${uuidv4()}`,
      metadata: input.metadata ?? {},
      status: "pending"
    });

    logger.info(
      { transactionId: row.id, userId, status: row.status, operationType: row.operationType },
      "Transaction intent created"
    );

    return row;
  },

  updateStatus: async (
    userId: string,
    id: string,
    input: { status: "pending" | "initiated" | "success" | "failed" | "cancelled" | "timeout"; failureReason?: string; metadata?: Record<string, unknown> }
  ) => {
    const row = await TransactionsRepository.updateOwnedStatus(id, userId, input);
    if (!row) {
      throw new AppError("Transaction intent not found", 404);
    }

    if (["success", "failed", "cancelled", "timeout"].includes(input.status)) {
      await ActivityService.log({
        userId,
        category: "transaction",
        action: activityLabel(row.operationType, row.amount),
        context: { status: input.status, serverReference: row.serverReference }
      });
    }

    logger.info(
      { transactionId: row.id, userId, status: row.status, operationType: row.operationType },
      "Transaction intent status updated"
    );

    return row;
  },

  getOne: async (userId: string, id: string) => {
    const row = await TransactionsRepository.findOwnedById(id, userId);
    if (!row) {
      throw new AppError("Transaction intent not found", 404);
    }
    return row;
  },

  listHistory: async (userId: string, page: number, limit: number, filters: { status?: string; operationType?: string }) => {
    return TransactionsRepository.listOwned(userId, page, limit, filters);
  },

  retryAsNew: async (userId: string, id: string) => {
    const original = await TransactionsRepository.findOwnedById(id, userId);
    if (!original) {
      throw new AppError("Transaction intent not found", 404);
    }
    if (!["failed", "timeout", "cancelled"].includes(original.status)) {
      throw new AppError("Only failed/cancelled/timeout transactions can be retried", 400);
    }

    const retried = await TransactionsRepository.create({
      userId,
      deviceId: original.deviceId,
      operationType: original.operationType,
      operator: original.operator,
      simSlot: original.simSlot,
      recipientNumber: original.recipientNumber,
      amount: original.amount,
      bundleId: original.bundleId,
      clientReference: `${original.clientReference}-retry-${Date.now()}`,
      serverReference: `ZQ-${uuidv4()}`,
      metadata: {
        ...original.metadata,
        retryOf: original.id
      },
      status: "pending"
    });

    logger.info(
      { transactionId: retried.id, retryOf: original.id, userId, operationType: retried.operationType },
      "Transaction intent retried as new"
    );

    return retried;
  }
};
