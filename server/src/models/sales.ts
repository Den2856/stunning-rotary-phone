import { Schema, model, Document } from "mongoose";

export interface ISalesPoint {
  month: string;
  current: number;
  baseline: number;
}

export interface ISalesOverview extends Document {
  title: string;
  note: string;
  points: ISalesPoint[];
}

const PointSchema = new Schema<ISalesPoint>({
  month: { type: String, required: true },
  current: { type: Number, required: true },
  baseline: { type: Number, required: true },
});

const SalesSchema = new Schema<ISalesOverview>(
  {
    title: { type: String, required: true, default: "Sales overview" },
    note: { type: String, required: true },
    points: { type: [PointSchema], required: true, default: [] },
  },
  { timestamps: true }
);

export const SalesOverview = model<ISalesOverview>("SalesOverview", SalesSchema);
