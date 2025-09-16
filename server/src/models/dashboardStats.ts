import { Schema, model, Document } from "mongoose";

export type StatKey = "money_today" | "users_today" | "clients_new" | "sales_total";

export interface IDashboardStat extends Document {
  key: StatKey;
  label: string;
  value: number;
  currency?: string;
  deltaPct: number;
  order: number;
  icon: string;
  updatedAt: Date;
  createdAt: Date;
}

const DashboardStatSchema = new Schema<IDashboardStat>(
  {
    key: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    value: { type: Number, required: true, default: 0 },
    currency: { type: String },
    deltaPct: { type: Number, required: true, default: 0 },
    order: { type: Number, required: true, default: 0 },
    icon: { type: String, required: true, default: "default" },
  },
  { timestamps: true }
);

export const DashboardStat = model<IDashboardStat>("DashboardStat", DashboardStatSchema);
