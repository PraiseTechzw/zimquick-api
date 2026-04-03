import crypto from "crypto";

export const hashToken = (value: string): string =>
  crypto.createHash("sha256").update(value).digest("hex");

export const generateOtp = (): string =>
  Math.floor(100000 + Math.random() * 900000).toString();
