import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env";
import { allowedOrigins } from "./config/cors";
import { apiRateLimiter } from "./middleware/rateLimit";
import { requestLogger } from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import apiRouter from "./routes";

export const app = express();

app.use(requestLogger);
app.use(helmet());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: env.REQUEST_BODY_LIMIT }));
app.use(express.urlencoded({ extended: true, limit: env.REQUEST_BODY_LIMIT }));
app.use(apiRateLimiter);

app.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "OK", data: { uptime: process.uptime() } });
});

app.use("/api/v1", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
