/**
 * Health Check Controller
 * Handles health check requests
 */

import type { Request, Response } from "express";
import { HealthService } from "@/services/health.service.js";
import { ResponseFormatter } from "@/utils/response-formatter.js";

export class HealthController {
  private healthService: HealthService;

  constructor() {
    this.healthService = new HealthService();
  }

  /**
   * GET /health
   * Returns system health status
   */
  getHealth = async (req: Request, res: Response): Promise<void> => {
    const healthStatus = await this.healthService.getHealthStatus();
    
    ResponseFormatter.success(res, healthStatus);
  };

  /**
   * GET /health/ping
   * Simple ping endpoint
   */
  ping = (req: Request, res: Response): void => {
    ResponseFormatter.success(res, {
      message: "pong",
      timestamp: new Date().toISOString(),
    });
  };
}
