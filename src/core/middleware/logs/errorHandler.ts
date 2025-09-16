import { Request, Response, NextFunction } from 'express';
import { logger } from './logger';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // Log error with additional context
  logger.error({
    message: err.message,
    method: req.method,
    url: req.url,
    ip: req.ip,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    user: (req as any).user?.id || 'anonymous'
  });

  // Determine status code
  const statusCode = err.statusCode || err.status || 500;
  
  // Don't expose internal errors in production
  const message = statusCode === 500 && process.env.NODE_ENV === 'production' 
    ? 'Internal Server Error' 
    : err.message;
  
  // Send error response
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}