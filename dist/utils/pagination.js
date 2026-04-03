"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPagination = void 0;
const getPagination = (page, limit) => {
    const p = Math.max(page ?? 1, 1);
    const l = Math.min(Math.max(limit ?? 20, 1), 100);
    return { page: p, limit: l, offset: (p - 1) * l };
};
exports.getPagination = getPagination;
