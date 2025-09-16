import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { listCards, addCard, removeCard, getIncome, getInvoices } from "../controllers/wallet";

const r = Router();
r.get("/wallet/cards",    authMiddleware, listCards);
r.post("/wallet/cards",   authMiddleware, addCard);
r.delete("/wallet/cards/:id", authMiddleware, removeCard);

r.get("/wallet/income",   authMiddleware, getIncome);
r.get("/wallet/invoices", authMiddleware, getInvoices);

export default r;
