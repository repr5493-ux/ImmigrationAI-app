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

  // Legacy compatibility routes (redirect to new endpoints)
  app.get("/api/leads", (req, res) => {
    res.redirect("/api/applications");
  });

  logger.info("API routes registered");
  return httpServer;
}
