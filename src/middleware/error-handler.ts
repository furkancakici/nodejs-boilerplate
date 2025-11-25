/**
 * Global Error Handler Middleware
 * Catches all errors and formats them consistently
 */

import type { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/app-error.js";
import { ResponseFormatter } from "@/utils/response-formatter.js";
import { logger } from "@/utils/logger.js";
import { isDevelopment } from "@/config/config.js";

export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Log the error
  logger.error(`Error in ${req.method} ${req.path}:`, err);

  // Default error values
  let statusCode = 500;
  let message = "Internal server error";
  let code = "INTERNAL_SERVER_ERROR";
  let details: any = undefined;

  // Handle AppError instances
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    code = err.code || "APP_ERROR";
  }

  // Handle Zod validation errors
  if (err.name === "ZodError") {
    statusCode = 400;
    message = "Validation failed";
    code = "VALIDATION_ERROR";
    details = (err as any).errors;
  }

  // Handle Prisma errors
  if (err.name === "PrismaClientKnownRequestError") {
    statusCode = 400;
    message = "Database operation failed";
    code = "DATABASE_ERROR";
    
    // Don't expose internal database errors in production
    if (isDevelopment()) {
      details = { prismaCode: (err as any).code };
    }
  }

  // Include stack trace in development
  if (isDevelopment() && err.stack) {
    details = {
      ...details,
      stack: err.stack.split("\n"),
    };
  }

  // Send error response
  ResponseFormatter.error(res, message, statusCode, code, details);
}
