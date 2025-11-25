/**
 * Express Type Extensions
 * Extends Express types with custom properties
 */

import type { ApiResponse } from "@/utils/response-formatter.js";

declare global {
  namespace Express {
    interface Request {
      // Add custom request properties here
      requestId?: string;
      user?: {
        id: string;
        email: string;
        role: string;
      };
      startTime?: number;
    }

    interface Response {
      // Helper methods can be added here if needed
    }
  }
}

export {};
