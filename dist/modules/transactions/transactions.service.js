"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const uuid_1 = require("uuid");
const errors_1 = require("../../utils/errors");
const activity_service_1 = require("../activity/activity.service");
const transactions_repository_1 = require("./transactions.repository");
const logger_1 = require("../../config/logger");
const activityLabel = (operationType, amount) => {
    if (operationType === "send_money")
        return `Sent ${amount ? `$${amount}` : "money"}`;
    if (operationType === "buy_airtime")
        return `Bought ${amount ? `$${amount}` : ""} airtime`.trim();
    if (operationType === "buy_data")
        return "Bought data bundle";
    return "Checked balance";
};
exports.TransactionsService = {
    createIntent: async (userId, input) => {
        const row = await transactions_repository_1.TransactionsRepository.create({
            userId,
            deviceId: input.deviceId,
            operationType: input.operationType,
            operator: input.operator,
            simSlot: input.simSlot,
            recipientNumber: input.recipientNumber,
            amount: input.amount?.toFixed(2),
            bundleId: input.bundleId,
            clientReference: input.clientReference,
            serverReference: `ZQ-${(0, uuid_1.v4)()}`,
            metadata: input.metadata ?? {},
            status: "pending"
        });
        logger_1.logger.info({ transactionId: row.id, userId, status: row.status, operationType: row.operationType }, "Transaction intent created");
        return row;
    },
    updateStatus: async (userId, id, input) => {
        const row = await transactions_repository_1.TransactionsRepository.updateOwnedStatus(id, userId, input);
        if (!row) {
            throw new errors_1.AppError("Transaction intent not found", 404);
        }
        if (["success", "failed", "cancelled", "timeout"].includes(input.status)) {
            await activity_service_1.ActivityService.log({
                userId,
                category: "transaction",
                action: activityLabel(row.operationType, row.amount),
                context: { status: input.status, serverReference: row.serverReference }
            });
        }
        logger_1.logger.info({ transactionId: row.id, userId, status: row.status, operationType: row.operationType }, "Transaction intent status updated");
        return row;
    },
    getOne: async (userId, id) => {
        const row = await transactions_repository_1.TransactionsRepository.findOwnedById(id, userId);
        if (!row) {
            throw new errors_1.AppError("Transaction intent not found", 404);
        }
        return row;
    },
    listHistory: async (userId, page, limit, filters) => {
        return transactions_repository_1.TransactionsRepository.listOwned(userId, page, limit, filters);
    },
    retryAsNew: async (userId, id) => {
        const original = await transactions_repository_1.TransactionsRepository.findOwnedById(id, userId);
        if (!original) {
            throw new errors_1.AppError("Transaction intent not found", 404);
        }
        if (!["failed", "timeout", "cancelled"].includes(original.status)) {
            throw new errors_1.AppError("Only failed/cancelled/timeout transactions can be retried", 400);
        }
        const retried = await transactions_repository_1.TransactionsRepository.create({
            userId,
            deviceId: original.deviceId,
            operationType: original.operationType,
            operator: original.operator,
            simSlot: original.simSlot,
            recipientNumber: original.recipientNumber,
            amount: original.amount,
            bundleId: original.bundleId,
            clientReference: `${original.clientReference}-retry-${Date.now()}`,
            serverReference: `ZQ-${(0, uuid_1.v4)()}`,
            metadata: {
                ...original.metadata,
                retryOf: original.id
            },
            status: "pending"
        });
        logger_1.logger.info({ transactionId: retried.id, retryOf: original.id, userId, operationType: retried.operationType }, "Transaction intent retried as new");
        return retried;
    }
};
