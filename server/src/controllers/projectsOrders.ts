import { RequestHandler } from "express";
import { Project } from "../models/project";
import { Order } from "../models/order";

export const getProjects: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const rows = await Project.find().sort({ order: 1 }).lean();
    res.json(rows);
  } catch (e) { next(e); }
};

export const getOrders: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const rows = await Order.find().sort({ createdAt: -1 }).limit(6).lean();
    res.json(rows);
  } catch (e) { next(e); }
};
