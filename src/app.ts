import express, { Application } from "express";
import cors from "cors";
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import { requestLogger } from "./core/middleware/logs/requestLogger";
import { errorHandler } from "./core/middleware/logs/errorHandler";
import Router from "./routes/v1";
import { checkStaticToken } from "./core/middleware/key/checkStaticToken";
import { validatedEnv } from "./config/validate-env";

const app: Application = express();

// Security middleware
app.use(helmet({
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

// CORS configuration
app.use(cors({
  origin: "http://localhost:3001", // validatedEnv.PORT || 
  credentials: true,
  optionsSuccessStatus: 200
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt("900000"), // 15 minutes - validatedEnv.RATE_LIMIT_WINDOW_MS ||
  max: parseInt("100"), // limit each IP to 100 requests per windowMs - validatedEnv.RATE_LIMIT_MAX_REQUESTS ||
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Compression middleware
app.use(compression());

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    skip: (req, res) => res.statusCode < 400 // Only log errors in production
  }));
}

// Static files
// app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Custom middleware
app.use(requestLogger);
app.use(checkStaticToken);
app.use(cookieParser()); // validatedEnv.COOKIE_SECRET



// Health check endpoint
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

// API routes
app.use("/api/v1", Router);

// 404 handler
app.use('/{*splat}', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handling - must be last
app.use(errorHandler);

export default app;