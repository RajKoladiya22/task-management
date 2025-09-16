// src/server.ts
import { envConfiguration } from "./config/env.config";
import { validatedEnv } from "./config/validate-env";
import app from "./app";
import { shutdownDb } from "./config/database.config";
import { logger } from "./core/middleware/logs/logger";

// Load environment configuration
envConfiguration();
const env = validatedEnv;

// Health check endpoint (better to define this in your app.ts)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV
  });
});



// Create and start server
const server = app.listen(env.PORT, () => {
  logger.info(
    `🚀 Server listening on http://localhost:${env.PORT} - [${env.NODE_ENV}]`
  );
});

// Graceful shutdown
const shutdown = async (signal: string) => {
  logger.info(`${signal} received: starting graceful shutdown`);

  // Stop accepting new connections
  server.close(async () => {
    logger.info("HTTP server closed");

    // Close database connection
    await shutdownDb();
    logger.info("Database disconnected");

    // Exit process
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    logger.error("Could not close connections in time, forcefully shutting down");
    process.exit(1);
  }, 10000);
};

// Listen for shutdown signals
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.error("Uncaught Exception:", error);
  shutdown("uncaughtException");
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.error("Unhandled Rejection at:", promise, "reason:", reason);
  shutdown("unhandledRejection");
});