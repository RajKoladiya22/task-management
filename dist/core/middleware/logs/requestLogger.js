"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = requestLogger;
const logger_1 = require("./logger");
function requestLogger(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        var _a;
        const duration = Date.now() - start;
        const logData = {
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration: `${duration}ms`,
            ip: req.ip,
            userAgent: req.get('User-Agent'),
            userId: ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id) || 'anonymous'
        };
        if (res.statusCode >= 400) {
            logger_1.logger.warn('HTTP Request Warning', logData);
        }
        else {
            logger_1.logger.info('HTTP Request', logData);
        }
    });
    next();
}
//# sourceMappingURL=requestLogger.js.map