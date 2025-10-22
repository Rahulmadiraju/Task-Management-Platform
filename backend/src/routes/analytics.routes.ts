import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { overview, userMetrics, trends, commentsTrends, exportCSV } from "../controllers/analytics.controller";

const router = Router();
router.use(authenticate);

router.get("/overview", overview);
router.get("/user/:userId", userMetrics);
router.get("/trends", trends);
router.get("/comments-trends", commentsTrends);
router.get("/export-csv", exportCSV);

export default router;
