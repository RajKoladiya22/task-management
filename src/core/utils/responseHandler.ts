// core/utils/responseHandler.ts
import { Response } from "express";

// Define response interfaces for better type safety
interface SuccessResponse {
  status: number;
  success: boolean;
  message: string;
  data?: any;
  meta?: any;
}

interface ErrorResponse {
  status: number;
  success: boolean;
  message: string;
  errors?: any;
  code?: string;
}

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Success Response
export const sendSuccessResponse = (
  res: Response,
  status: number,
  message: string,
  data: any = {},
  meta?: any
): Response => {
  const response: SuccessResponse = {
    status,
    success: true,
    message,
    data,
  };

  if (meta) {
    response.meta = meta;
  }

  return res.status(status).json(response);
};

// Paginated Success Response
export const sendPaginatedSuccessResponse = (
  res: Response,
  status: number,
  message: string,
  data: any,
  pagination: PaginationMeta
): Response => {
  return res.status(status).json({
    status,
    success: true,
    message,
    data,
    meta: {
      pagination
    }
  });
};

// Error Response
export const sendErrorResponse = (
  res: Response,
  status: number,
  message: string,
  errors: any = {},
  code?: string
): Response => {
  const response: ErrorResponse = {
    status,
    success: false,
    message,
    errors,
  };

  if (code) {
    response.code = code;
  }

  return res.status(status).json(response);
};

// Common error responses for consistency
export const ErrorResponses = {
  notFound: (res: Response, resource: string = "Resource") => 
    sendErrorResponse(res, 404, `${resource} not found`),
  
  unauthorized: (res: Response, message: string = "Unauthorized access") => 
    sendErrorResponse(res, 401, message),
  
  forbidden: (res: Response, message: string = "Access forbidden") => 
    sendErrorResponse(res, 403, message),
  
  badRequest: (res: Response, message: string = "Bad request", errors: any = {}) => 
    sendErrorResponse(res, 400, message, errors),
  
  serverError: (res: Response, message: string = "Internal server error") => 
    sendErrorResponse(res, 500, message),
  
  validationError: (res: Response, errors: any) => 
    sendErrorResponse(res, 422, "Validation failed", errors, "VALIDATION_ERROR"),
};

// Helper to create pagination metadata
export const createPaginationMeta = (
  page: number,
  limit: number,
  total: number
): PaginationMeta => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    page,
    limit,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
};


















// // Basic success response
// sendSuccessResponse(res, 200, "User created successfully", user);

// // Paginated response
// const users = await User.find({});
// const paginationMeta = createPaginationMeta(1, 10, 100);
// sendPaginatedSuccessResponse(res, 200, "Users retrieved", users, paginationMeta);

// // Error responses
// ErrorResponses.notFound(res, "User");
// ErrorResponses.unauthorized(res, "Invalid credentials");
// ErrorResponses.validationError(res, { email: "Email is required" });