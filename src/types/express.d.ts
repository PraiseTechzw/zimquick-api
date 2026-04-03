import "express";

declare global {
  namespace Express {
    interface UserIdentity {
      id: string;
      role: "user" | "admin";
      tokenVersion: number;
    }

    interface Request {
      user?: UserIdentity;
    }
  }
}

export {};
