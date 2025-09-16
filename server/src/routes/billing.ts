import { Router } from "express";
import { listBillingInfos, createBillingInfo, updateBillingInfo, deleteBillingInfo } from "../controllers/billing/billingInfo";
import { listTransactions, createTransaction } from "../controllers/billing/transactions";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/billing/infos", authMiddleware, listBillingInfos);
router.post("/billing/infos", authMiddleware, createBillingInfo);
router.patch("/billing/infos/:id", authMiddleware, updateBillingInfo);
router.delete("/billing/infos/:id", authMiddleware, deleteBillingInfo);

router.get("/transactions", authMiddleware, listTransactions);
router.post("/transactions", authMiddleware, createTransaction);

export default router;
