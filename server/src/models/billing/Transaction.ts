import { Schema, model, Types, Document } from "mongoose";

export interface ITransaction extends Document {
  owner: Types.ObjectId;
  title: string;
  date: Date;
  amount: number;
  status?: "pending" | "done";
}

const TransactionSchema = new Schema<ITransaction>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", index: true, required: true },
    title: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "done"], default: "done" },
  },
  { timestamps: true }
);

export default model<ITransaction>("Transaction", TransactionSchema);
