import { RequestHandler } from "express";
import { Author } from "../models/author";

export const getAuthors: RequestHandler = async (_req, res, next): Promise<void> => {
  try {
    const rows = await Author.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json(rows);
  } catch (e) { next(e); }
};
