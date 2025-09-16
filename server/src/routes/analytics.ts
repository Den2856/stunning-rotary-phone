import { Router } from "express";
import { getActivity, getSales } from "../controllers/analytics";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.get("/activity", authMiddleware, getActivity);
router.get("/sales", authMiddleware, getSales);

export default router;
