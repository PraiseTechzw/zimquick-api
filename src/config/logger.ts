import pino from "pino";
import { env } from "./env";

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: ["req.headers.authorization", "req.body.password", "req.body.newPassword", "req.body.currentPassword"],
  base: {
    service: "zimquick-api"
  }
});
