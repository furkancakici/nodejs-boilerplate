/**
 * Health Check Service
 * Provides system health information
 */

import { prisma } from "@/lib/prisma.js";

export interface HealthStatus {
  status: "healthy" | "unhealthy";
  timestamp: string;
  uptime: number;
  database: {
    connected: boolean;
    responseTime?: number;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
}

export class HealthService {
  /**
   * Get comprehensive health status
   */
  async getHealthStatus(): Promise<HealthStatus> {
    const dbStatus = await this.checkDatabase();
    const memoryStatus = this.getMemoryUsage();

    return {
      status: dbStatus.connected ? "healthy" : "unhealthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: dbStatus,
      memory: memoryStatus,
    };
  }

  /**
   * Check database connection
   */
  private async checkDatabase(): Promise<{ connected: boolean; responseTime?: number }> {
    try {
      const startTime = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      const responseTime = Date.now() - startTime;

      return {
        connected: true,
        responseTime,
      };
    } catch (error) {
      return {
        connected: false,
      };
    }
  }

  /**
   * Get memory usage information
   */
  private getMemoryUsage(): { used: number; total: number; percentage: number } {
    const memoryUsage = process.memoryUsage();
    const totalMemory = memoryUsage.heapTotal;
    const usedMemory = memoryUsage.heapUsed;
    const percentage = (usedMemory / totalMemory) * 100;

    return {
      used: Math.round(usedMemory / 1024 / 1024), // MB
      total: Math.round(totalMemory / 1024 / 1024), // MB
      percentage: Math.round(percentage * 100) / 100,
    };
  }
}
