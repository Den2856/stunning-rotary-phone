import { RequestHandler } from "express";
import { PromoCard } from "../models/promo";

export const getPromos: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const rows = await PromoCard.find().sort({ order: 1 }).lean();
    res.json(rows);
  } catch (e) { next(e); }
};
