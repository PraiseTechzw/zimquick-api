import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db, pool } from "./index";
import { logger } from "../config/logger";

const run = async (): Promise<void> => {
  try {
    await migrate(db, { migrationsFolder: "drizzle" });
    logger.info("Migrations complete");
  } catch (err) {
    logger.error({ err }, "Migration failed");
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

void run();
