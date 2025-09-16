import { Router } from "express";
import { getAuthors } from "../controllers/author";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();
router.get("/authors", authMiddleware, getAuthors);

export default router;
