"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const migrator_1 = require("drizzle-orm/node-postgres/migrator");
const index_1 = require("./index");
const logger_1 = require("../config/logger");
const run = async () => {
    try {
        await (0, migrator_1.migrate)(index_1.db, { migrationsFolder: "drizzle" });
        logger_1.logger.info("Migrations complete");
    }
    catch (err) {
        logger_1.logger.error({ err }, "Migration failed");
        process.exitCode = 1;
    }
    finally {
        await index_1.pool.end();
    }
};
void run();
