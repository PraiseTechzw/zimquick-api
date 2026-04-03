"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.pool = void 0;
const pg_1 = require("pg");
const node_postgres_1 = require("drizzle-orm/node-postgres");
const env_1 = require("../config/env");
const logger_1 = require("../config/logger");
exports.pool = new pg_1.Pool({
    connectionString: env_1.env.DATABASE_URL,
    max: 20,
    idleTimeoutMillis: 30000
});
exports.pool.on("error", (err) => {
    logger_1.logger.error({ err }, "Postgres pool error");
});
exports.db = (0, node_postgres_1.drizzle)(exports.pool);
