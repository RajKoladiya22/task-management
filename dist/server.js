"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_config_1 = require("./config/env.config");
const validate_env_1 = require("./config/validate-env");
const app_1 = __importDefault(require("./app"));
const database_config_1 = require("./config/database.config");
const logger_1 = require("./core/middleware/logs/logger");
(0, env_config_1.envConfiguration)();
const env = validate_env_1.validatedEnv;
app_1.default.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV
    });
});
const server = app_1.default.listen(env.PORT, () => {
    logger_1.logger.info(`🚀 Server listening on http://localhost:${env.PORT} - [${env.NODE_ENV}]`);
});
const shutdown = async (signal) => {
    logger_1.logger.info(`${signal} received: starting graceful shutdown`);
    server.close(async () => {
        logger_1.logger.info("HTTP server closed");
        await (0, database_config_1.shutdownDb)();
        logger_1.logger.info("Database disconnected");
        process.exit(0);
    });
    setTimeout(() => {
        logger_1.logger.error("Could not close connections in time, forcefully shutting down");
        process.exit(1);
    }, 10000);
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("uncaughtException", (error) => {
    logger_1.logger.error("Uncaught Exception:", error);
    shutdown("uncaughtException");
});
process.on("unhandledRejection", (reason, promise) => {
    logger_1.logger.error("Unhandled Rejection at:", promise, "reason:", reason);
    shutdown("unhandledRejection");
});
//# sourceMappingURL=server.js.map