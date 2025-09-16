import { Request, Response } from "express";
import BillingInfo from "../../models/billing/BillingInfo";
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


export async function listBillingInfos(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  const askAll = String(req.query.all).toLowerCase() === "1" || String(req.query.all).toLowerCase() === "true";

  let query: any = askAll ? {} : owner ? { owner } : {};
  let rows = await BillingInfo.find(query).sort({ createdAt: 1 }).lean();

  if (!askAll && owner && rows.length === 0) {
    const orphaned = await BillingInfo.find({
      $or: [{ owner: { $exists: false } }, { owner: null }],
    })
      .sort({ createdAt: 1 })
      .lean();
    if (orphaned.length) rows = orphaned;
  }

  res.json(rows);
}

export async function createBillingInfo(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  if (!owner) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { fullName, company, email, vat } = req.body;
  if (!fullName || !company || !email || !vat) {
    res.status(400).json({ message: "fullName, company, email, vat are required" });
    return;
  }
  const created = await BillingInfo.create({ owner, fullName, company, email, vat });
  res.status(201).json(created);
}

export async function updateBillingInfo(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  if (!owner) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { id } = req.params;
  const { fullName, company, email, vat } = req.body;

  const doc = await BillingInfo.findOneAndUpdate(
    { _id: id, owner },
    { $set: { fullName, company, email, vat } },
    { new: true }
  );
  if (!doc) {
    res.status(404).json({ message: "Not found" });
    return;
  }
  res.json(doc);
}

export async function deleteBillingInfo(req: Request, res: Response): Promise<void> {
  const owner = getUserId(req);
  if (!owner) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { id } = req.params;
  const doc = await BillingInfo.findOneAndDelete({ _id: id, owner });
  if (!doc) {
    res.status(404).json({ message: "Not found" });
    return;
  }
  res.json({ ok: true });
}
