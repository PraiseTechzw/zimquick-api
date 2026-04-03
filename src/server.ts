import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { pool } from "./db";
import { redis } from "./lib/redis";
import { startJobs } from "./jobs";

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled promise rejection");
});

process.on("uncaughtException", (error) => {
  logger.fatal({ err: error }, "Uncaught exception");
  process.exit(1);
});

const start = async (): Promise<void> => {
  try {
    await pool.query("select 1");
    logger.info("Database connection established");

    await redis.connect();
    logger.info("Redis connection established");

    app.listen(env.PORT, () => {
      logger.info({ port: env.PORT }, "Server started");
    });

    startJobs();
  } catch (err) {
    logger.error({ err }, "Server startup failed");
    process.exit(1);
  }
};

void start();
