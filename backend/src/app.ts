import express from "express";
import cors from "cors";
import helmet from "helmet";
import xss from "xss-clean";
import rateLimit from "express-rate-limit";
import path from "path";
import { json, urlencoded } from "express";

// Routes
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import commentRoutes from "./routes/comment.routes";
import fileRoutes from "./routes/file.routes";
import analyticsRoutes from "./routes/analytics.routes";

// Middlewares
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

// SECURITY MIDDLEWARES
app.use(helmet());
app.use(cors());
app.use(xss() as any); // xss-clean type casting
app.use(json({ limit: "10mb" }));
app.use(urlencoded({ extended: true }));

// RATE LIMITER
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 200,
});
app.use(limiter);


// STATIC FILES (UPLOADS)
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));


// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/analytics", analyticsRoutes);

// HEALTH CHECK
app.get("/health", (_req, res) => res.json({ ok: true }));


// ERROR HANDLER
app.use(errorHandler);

export default app;
