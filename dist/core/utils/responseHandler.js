"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaginationMeta = exports.ErrorResponses = exports.sendErrorResponse = exports.sendPaginatedSuccessResponse = exports.sendSuccessResponse = void 0;
const sendSuccessResponse = (res, status, message, data = {}, meta) => {
    const response = {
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
exports.sendSuccessResponse = sendSuccessResponse;
const sendPaginatedSuccessResponse = (res, status, message, data, pagination) => {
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
exports.sendPaginatedSuccessResponse = sendPaginatedSuccessResponse;
const sendErrorResponse = (res, status, message, errors = {}, code) => {
    const response = {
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
exports.sendErrorResponse = sendErrorResponse;
exports.ErrorResponses = {
    notFound: (res, resource = "Resource") => (0, exports.sendErrorResponse)(res, 404, `${resource} not found`),
    unauthorized: (res, message = "Unauthorized access") => (0, exports.sendErrorResponse)(res, 401, message),
    forbidden: (res, message = "Access forbidden") => (0, exports.sendErrorResponse)(res, 403, message),
    badRequest: (res, message = "Bad request", errors = {}) => (0, exports.sendErrorResponse)(res, 400, message, errors),
    serverError: (res, message = "Internal server error") => (0, exports.sendErrorResponse)(res, 500, message),
    validationError: (res, errors) => (0, exports.sendErrorResponse)(res, 422, "Validation failed", errors, "VALIDATION_ERROR"),
};
const createPaginationMeta = (page, limit, total) => {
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
exports.createPaginationMeta = createPaginationMeta;
//# sourceMappingURL=responseHandler.js.map