import { RequestHandler } from "express";
import { DashboardStat } from "../models/dashboardStats";

export const getSummary: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const stats = await DashboardStat.find().sort({ order: 1 }).lean();
    res.json(stats); 
  } catch (e) {
    next(e);
  }
};

export const upsertSummary: RequestHandler = async (req, res, next): Promise<void> => {
  try {
    const items = Array.isArray(req.body) ? req.body : [];
    if (!items.length) {
      res.status(400).json({ message: "Empty payload" });
      return;
    }

    await DashboardStat.bulkWrite(
      items.map((it) => ({
        updateOne: { filter: { key: it.key }, update: it, upsert: true },
      }))
    );

    const stats = await DashboardStat.find().sort({ order: 1 }).lean();
    res.json(stats);
  } catch (e) {
    next(e);
  }
};
