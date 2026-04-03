import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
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
    app.listen(env.PORT, () => {
      logger.info({ port: env.PORT }, "Server started");
    });

    startJobs();

    void import("./db")
      .then(({ pool }) => pool.query("select 1"))
      .then(() => logger.info("Database connection established"))
      .catch((err) => logger.warn({ err }, "Database not available at startup; DB-backed routes will fail until it is running"));
  } catch (err) {
    logger.error({ err }, "Server startup failed");
    process.exit(1);
  }
};

void start();
