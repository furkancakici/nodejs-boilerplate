/**
 * Health Check Routes
 * Defines health check endpoints
 */

import { Router } from "express";
import { HealthController } from "@/controllers/health.controller.js";
import { asyncHandler } from "@/middleware/async-handler.js";

const router = Router();
const healthController = new HealthController();

// GET /health - Comprehensive health check
router.get("/", asyncHandler(healthController.getHealth));

// GET /health/ping - Simple ping
router.get("/ping", healthController.ping);

export default router;
