import type { Express } from "express";
import { createServer, type Server } from "http";
import { logger } from "./lib/logger";
import authRoutes from "./routes/auth";
import applicationRoutes from "./routes/applications";
import documentRoutes from "./routes/documents";
import aiRoutes from "./routes/ai";
import statsRoutes from "./routes/stats";
import healthRoutes from "./routes/health";
import researchRoutes from "./routes/research";
import stripeRoutes from "./routes/stripe";
import notificationRoutes from "./routes/notifications";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Health check (no auth required)
  app.use("/health", healthRoutes);

  // API routes
  app.use("/api/auth", authRoutes);
  app.use("/api/applications", applicationRoutes);
  app.use("/api/documents", documentRoutes);
  app.use("/api/ai", aiRoutes);
  app.use("/api/stats", statsRoutes);
  app.use("/api/research", researchRoutes);
  app.use("/api/stripe", stripeRoutes);
  app.use("/api/notifications", notificationRoutes);

  // Legacy compatibility
  app.get("/api/leads", (req, res) => {
    res.redirect("/api/applications");
  });

  // API Documentation (optional)
  try {
    const swaggerUi = require("swagger-ui-express");
    const { specs } = require("./lib/swagger");
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
    logger.info("Swagger API docs available at /api-docs");
  } catch (err) {
    logger.warn("Swagger not available");
  }

  logger.info("API routes registered");
  return httpServer;
}