import { Router } from "express";
import { getPromos } from "../controllers/promo";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.get("/promos", authMiddleware, getPromos);
export default router;
