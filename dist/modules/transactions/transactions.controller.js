"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsController = void 0;
const response_1 = require("../../utils/response");
const transactions_service_1 = require("./transactions.service");
exports.TransactionsController = {
    createIntent: async (req, res) => {
        const data = await transactions_service_1.TransactionsService.createIntent(req.user.id, req.body);
        return (0, response_1.sendSuccess)(res, "Transaction intent created", data, 201);
    },
    updateStatus: async (req, res) => {
        const data = await transactions_service_1.TransactionsService.updateStatus(req.user.id, req.params.id, req.body);
        return (0, response_1.sendSuccess)(res, "Transaction intent updated", data);
    },
    getOne: async (req, res) => {
        const data = await transactions_service_1.TransactionsService.getOne(req.user.id, req.params.id);
        return (0, response_1.sendSuccess)(res, "Transaction intent fetched", data);
    },
    list: async (req, res) => {
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 20);
        const data = await transactions_service_1.TransactionsService.listHistory(req.user.id, page, limit, {
            status: req.query.status,
            operationType: req.query.operationType
        });
        return (0, response_1.sendSuccess)(res, "Transaction history fetched", data.rows, 200, {
            page,
            limit,
            total: data.total,
            totalPages: Math.ceil(data.total / limit)
        });
    },
    retry: async (req, res) => {
        const data = await transactions_service_1.TransactionsService.retryAsNew(req.user.id, req.params.id);
        return (0, response_1.sendSuccess)(res, "Retry transaction intent created", data, 201);
    }
};
