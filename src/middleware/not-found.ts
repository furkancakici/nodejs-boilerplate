/**
 * 404 Not Found Handler
 * Handles requests to non-existent routes
 */

import type { Request, Response, NextFunction } from "express";
import { NotFoundError } from "@/utils/app-error.js";

/**
 * Catches all unmatched routes and throws 404 error
 */
export function notFoundHandler(req: Request, res: Response, next: NextFunction): void {
  next(new NotFoundError(`Route ${req.method} ${req.path} not found`));
}
