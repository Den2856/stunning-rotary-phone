import { Schema, model, Document } from "mongoose";
export interface IIncome extends Document {
  key: "salary" | "paypal";
  title: string;
  subtitle?: string;
  amount: number;
  icon?: string;
  order: number;
}
const IncomeSchema = new Schema<IIncome>({
  key: { type: String, enum: ["salary","paypal"], required: true, unique: true },
  title: { type: String, required: true },
  subtitle: String,
  amount: { type: Number, required: true },
  icon: String,
  order: { type: Number, default: 0 },
}, { timestamps: true });
export const Income = model<IIncome>("Income", IncomeSchema);
