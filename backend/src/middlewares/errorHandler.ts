import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const statusCode = typeof error?.status === "number" ? error.status : 500;
  const message = statusCode === 500 ? "Internal server error" : error.message;
  if (process.env.NODE_ENV !== "production") console.error(error);
  res.status(statusCode).json({ success: false, message });
};
