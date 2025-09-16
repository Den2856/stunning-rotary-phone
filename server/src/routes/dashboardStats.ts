import { Router } from "express";
import { getSummary, upsertSummary } from "../controllers/dashboardStats";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/summary", authMiddleware, getSummary);

router.post("/summary", authMiddleware, upsertSummary);

export default router;
