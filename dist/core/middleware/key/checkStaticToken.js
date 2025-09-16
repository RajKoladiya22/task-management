"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkStaticToken = void 0;
const validate_env_1 = require("../../../config/validate-env");
const responseHandler_1 = require("../../utils/responseHandler");
const logger_1 = require("../logs/logger");
const PUBLIC_PATHS = [
    '/health',
    '/api/v1/auth/login',
    '/api/v1/auth/register'
];
const checkStaticToken = (req, res, next) => {
    try {
        if (PUBLIC_PATHS.some(path => req.path.startsWith(path))) {
            return next();
        }
        const incoming = req.header("x-api-key") || req.header("authorization");
        const expected = validate_env_1.validatedEnv.STATIC_TOKEN;
        if (!incoming) {
            logger_1.logger.warn('Missing API key', { path: req.path, ip: req.ip });
            responseHandler_1.ErrorResponses.unauthorized(res, "Missing API Key");
        }
        const token = (incoming === null || incoming === void 0 ? void 0 : incoming.startsWith("Bearer "))
            ? incoming.slice(7).trim()
            : incoming;
        if (token !== expected) {
            logger_1.logger.warn('Invalid API key attempt', { path: req.path, ip: req.ip });
            responseHandler_1.ErrorResponses.forbidden(res, "Invalid API Key");
        }
        return next();
    }
    catch (err) {
        logger_1.logger.error('checkStaticToken error', { error: err });
        next(err);
    }
};
exports.checkStaticToken = checkStaticToken;
//# sourceMappingURL=checkStaticToken.js.map