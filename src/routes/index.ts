/**
 * Route Index
 * Aggregates and exports all application routes
 */

import { Router } from "express";
import { API_VERSION } from "@/config/constants.js";
import healthRoute from "./health.route.js";

const router = Router();

// API version prefix
const apiPrefix = `/api/${API_VERSION}`;

// Register routes
router.use(`${apiPrefix}/health`, healthRoute);

// Future routes will be added here:
// router.use(`${apiPrefix}/analyze`, analyzeRoute);
// router.use(`${apiPrefix}/history`, historyRoute);
// router.use(`${apiPrefix}/stats`, statsRoute);

export default router;
