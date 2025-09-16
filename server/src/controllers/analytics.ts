import { RequestHandler } from "express";
import { Activity } from "../models/activity";
import { SalesOverview } from "../models/sales";

export const getActivity: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const doc = await Activity.findOne({ key: "active_users" }).lean();
    res.json(doc ?? { key: "active_users", bars: [], deltaText: "", stats: [] });
  } catch (e) { next(e); }
};

export const getSales: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const doc = await SalesOverview.findOne().lean();
    res.json(doc ?? { title: "Sales overview", note: "", points: [] });
  } catch (e) { next(e); }
};
