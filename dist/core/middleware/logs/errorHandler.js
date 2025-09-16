"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const logger_1 = require("./logger");
function errorHandler(err, req, res, next) {
    var _a;
    logger_1.logger.error({
        message: err.message,
        method: req.method,
        url: req.url,
        ip: req.ip,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
        user: ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id) || 'anonymous'
    });
    const statusCode = err.statusCode || err.status || 500;
    const message = statusCode === 500 && process.env.NODE_ENV === 'production'
        ? 'Internal Server Error'
        : err.message;
    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
}
//# sourceMappingURL=errorHandler.js.map