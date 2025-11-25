/**
 * Request Logger Middleware
 * Logs HTTP requests with timing information
 */

import type { Request, Response, NextFunction } from "express";
import { logger } from "@/utils/logger.js";

/**
 * Logs incoming HTTP requests and their response times
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const startTime = Date.now();

  // Log when response finishes
  res.on("finish", () => {
    const duration = Date.now() - startTime;
    logger.http(req.method, req.path, res.statusCode, duration);
  });

  next();
}
