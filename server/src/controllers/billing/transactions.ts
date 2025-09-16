import { Request, Response } from "express";
import Transaction from "../../models/billing/Transaction";
import { Types } from "mongoose";

function getUserId(req: Request): Types.ObjectId | null {
  const anyReq = req as any;
  const raw =
    anyReq.user?.id ||
    anyReq.user?._id ||
    anyReq.userId ||
    anyReq.auth?.userId;
  if (!raw) return null;
  try {
    return new Types.ObjectId(raw);
  } catch {
    return null;
  }
}

export async function listTransactions(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  const askAll = String(req.query.all).toLowerCase() === "1" || String(req.query.all).toLowerCase() === "true";

  let query: any = askAll ? {} : owner ? { owner } : {};
  let rows = await Transaction.find(query).sort({ date: -1 }).lean();

  if (!askAll && owner && rows.length === 0) {
    const orphaned = await Transaction.find({
      $or: [{ owner: { $exists: false } }, { owner: null }],
    })
      .sort({ date: -1 })
      .lean();
    if (orphaned.length) rows = orphaned;
  }

  res.json(rows);
}

export async function createTransaction(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  if (!owner) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { title, date, amount, status } = req.body;
  if (!title || !date || typeof amount !== "number") {
    res.status(400).json({ message: "title, date, amount required" });
    return;
  }
  const created = await Transaction.create({ owner, title, date, amount, status });
  res.status(201).json(created);
}
