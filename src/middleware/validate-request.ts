/**
 * Request Validation Middleware
 * Validates request body, query, and params using Zod schemas
 */

import type { Request, Response, NextFunction } from "express";
import { z, type ZodSchema } from "zod";
import { ValidationError } from "@/utils/app-error.js";

interface ValidationSchemas {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

/**
 * Validates request data against Zod schemas
 * Usage: router.post('/path', validateRequest({ body: mySchema }), handler)
 */
export function validateRequest(schemas: ValidationSchemas) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate body
      if (schemas.body) {
        req.body = await schemas.body.parseAsync(req.body);
      }

      // Validate query
      if (schemas.query) {
        req.query = await schemas.query.parseAsync(req.query) as any;
      }

      // Validate params
      if (schemas.params) {
        req.params = await schemas.params.parseAsync(req.params) as any;
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Format Zod errors nicely
        const formattedErrors = error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
          code: err.code,
        }));

        next(
          new ValidationError(
            "Request validation failed",
            "VALIDATION_ERROR"
          )
        );
      } else {
        next(error);
      }
    }
  };
}

/**
 * Common validation schemas
 */
export const commonSchemas = {
  // Pagination query params
  pagination: z.object({
    page: z.string().transform(Number).pipe(z.number().min(1)).optional(),
    limit: z.string().transform(Number).pipe(z.number().min(1).max(100)).optional(),
  }),

  // MongoDB-style ID param
  id: z.object({
    id: z.string().min(1),
  }),

  // UUID param
  uuid: z.object({
    id: z.string().uuid(),
  }),
};
