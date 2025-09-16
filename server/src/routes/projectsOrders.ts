import { Router } from "express";
import { getProjects, getOrders } from "../controllers/projectsOrders";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.get("/projects", authMiddleware, getProjects);
router.get("/orders", authMiddleware, getOrders);
export default router;
