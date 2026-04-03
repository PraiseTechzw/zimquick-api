"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateParams = exports.validateQuery = exports.validateBody = void 0;
const validateBody = (schema) => (req, _res, next) => {
    req.body = schema.parse(req.body);
    next();
};
exports.validateBody = validateBody;
const validateQuery = (schema) => (req, _res, next) => {
    req.query = schema.parse(req.query);
    next();
};
exports.validateQuery = validateQuery;
const validateParams = (schema) => (req, _res, next) => {
    req.params = schema.parse(req.params);
    next();
};
exports.validateParams = validateParams;
