import { Request, Response, NextFunction } from "express";
import { validatedEnv } from "../../../config/validate-env";
import { ErrorResponses } from "../../utils/responseHandler";
import { logger } from "../logs/logger";


// Paths that don't require authentication
const PUBLIC_PATHS = [
  '/health',
  '/api/v1/auth/login',
  '/api/v1/auth/register'
];

export const checkStaticToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Skip authentication for public paths
    if (PUBLIC_PATHS.some(path => req.path.startsWith(path))) {
      return next();
    }

    const incoming = req.header("x-api-key") || req.header("authorization");
    const expected = validatedEnv.STATIC_TOKEN;

    // Missing token
    if (!incoming) {
      logger.warn('Missing API key', { path: req.path, ip: req.ip });
      ErrorResponses.unauthorized(res, "Missing API Key");
    }

    // Normalize Bearer header
    const token = incoming?.startsWith("Bearer ")
      ? incoming.slice(7).trim()
      : incoming;

    // Invalid token
    if (token !== expected) {
      logger.warn('Invalid API key attempt', { path: req.path, ip: req.ip });
      ErrorResponses.forbidden(res, "Invalid API Key");
    }

    // Valid token
    return next();
  } catch (err) {
    logger.error('checkStaticToken error', { error: err });
    next(err as Error);
  }
};