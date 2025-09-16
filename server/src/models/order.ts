import { Schema, model, Document } from "mongoose";

export interface IOrder extends Document {
  amount: number;
  title: string;
  createdAt: Date;
  icon?: "up" | "new" | "server" | "refund";
  accent?: string;
}

const OrderSchema = new Schema<IOrder>(
  {
    amount: { type: Number, required: true, default: 0 },
    title: { type: String, required: true },
    createdAt: { type: Date, required: true },
    icon: { type: String, enum: ["up", "new", "server", "refund"], default: "new" },
    accent: String,
  },
  { timestamps: true }
);

export const Order = model<IOrder>("Order", OrderSchema);
