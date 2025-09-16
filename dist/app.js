"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const requestLogger_1 = require("./core/middleware/logs/requestLogger");
const errorHandler_1 = require("./core/middleware/logs/errorHandler");
const v1_1 = __importDefault(require("./routes/v1"));
const checkStaticToken_1 = require("./core/middleware/key/checkStaticToken");
const app = (0, express_1.default)();
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    crossOriginEmbedderPolicy: false
}));
app.use((0, cors_1.default)({
    origin: "http://localhost:3001",
    credentials: true,
    optionsSuccessStatus: 200
}));
const limiter = (0, express_rate_limit_1.default)({
    windowMs: parseInt("900000"),
    max: parseInt("100"),
    message: "Too many requests from this IP, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
app.use((0, compression_1.default)());
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "10mb" }));
if (process.env.NODE_ENV === 'development') {
    app.use((0, morgan_1.default)('dev'));
}
else {
    app.use((0, morgan_1.default)('combined', {
        skip: (req, res) => res.statusCode < 400
    }));
}
app.use(requestLogger_1.requestLogger);
app.use(checkStaticToken_1.checkStaticToken);
app.use((0, cookie_parser_1.default)());
app.get('/health', (req, res) => {
    const clientIp = req.ip;
    const allForwarded = req.ips;
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
        ipAddress: clientIp,
        forwardedIps: allForwarded,
    });
});
app.use("/api/v1", v1_1.default);
app.use('/{*splat}', (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map