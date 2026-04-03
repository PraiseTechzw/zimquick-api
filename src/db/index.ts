import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env";
import { logger } from "../config/logger";

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000
});

pool.on("error", (err) => {
  logger.error({ err }, "Postgres pool error");
});

export const db = drizzle(pool);
