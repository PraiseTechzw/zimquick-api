"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const logger_1 = require("./config/logger");
const db_1 = require("./db");
const redis_1 = require("./lib/redis");
const jobs_1 = require("./jobs");
process.on("unhandledRejection", (reason) => {
    logger_1.logger.error({ reason }, "Unhandled promise rejection");
});
process.on("uncaughtException", (error) => {
    logger_1.logger.fatal({ err: error }, "Uncaught exception");
    process.exit(1);
});
const start = async () => {
    try {
        await db_1.pool.query("select 1");
        logger_1.logger.info("Database connection established");
        await redis_1.redis.connect();
        logger_1.logger.info("Redis connection established");
        app_1.app.listen(env_1.env.PORT, () => {
            logger_1.logger.info({ port: env_1.env.PORT }, "Server started");
        });
        (0, jobs_1.startJobs)();
    }
    catch (err) {
        logger_1.logger.error({ err }, "Server startup failed");
        process.exit(1);
    }
};
void start();
