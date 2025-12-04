import express from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { corsMiddleware, helmetMiddleware, apiLimiter } from "./middleware/security";
import { requestLogger } from "./lib/logger";
import { errorHandler } from "./middleware/errorHandler";
import { logger } from "./lib/logger";
import cookieParser from "cookie-parser";
import { testConnection } from "./db";

// Load environment variables
import "dotenv/config";

const app = express();
const httpServer = createServer(app);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

// Trust proxy (for Railway/Heroku)
app.set("trust proxy", 1);

// Security middleware (order matters!)
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(cookieParser());

// Body parsing
app.use(
  express.json({
    limit: "10mb",
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);
app.use(express.urlencoded({ extended: false, limit: "10mb" }));

// Request logging
app.use(requestLogger);

// Rate limiting (applied to all routes, can be overridden per route)
app.use("/api", apiLimiter);

// ------------------------------------------------------------------
// ⭐ RAILWAY HEALTHCHECK FIX: Add /health route early
// ------------------------------------------------------------------
app.get("/health", (_req, res) => {
    // Respond immediately with 200 OK. This is essential for deployment success.
    res.status(200).send("OK");
});
// ------------------------------------------------------------------

(async () => {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    if (!dbConnected) {
      logger.error("Database connection failed. Please check DATABASE_URL.");
      process.exit(1);
    }
    logger.info("Database connected successfully");

    // Register routes
    await registerRoutes(httpServer, app);

    // Error handling (must be last)
    app.use(errorHandler);

    // Serve static files in production, Vite in development
    if (process.env.NODE_ENV === "production") {
      serveStatic(app);
    } else {
      const { setupVite } = await import("./vite");
      await setupVite(httpServer, app);
    }

    // Start server
    const port = parseInt(process.env.PORT || "5000", 10);
    httpServer.listen(
      {
        port,
        host: "0.0.0.0",
        reusePort: true,
      },
      () => {
        logger.info({ port, env: process.env.NODE_ENV }, "Server started");
      },
    );
  } catch (error) {
    logger.error({ error }, "Failed to start server");
    process.exit(1);
  }
})();
