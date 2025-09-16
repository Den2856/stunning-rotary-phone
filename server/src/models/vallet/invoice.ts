import { Schema, model, Document } from "mongoose";
export interface IInvoice extends Document {
  code: string;
  date: Date;
  amount: number;
  pdfUrl?: string;
}
const InvoiceSchema = new Schema<IInvoice>({
  code: { type: String, required: true },
  date: { type: Date, required: true },
  amount: { type: Number, required: true },
  pdfUrl: String,
}, { timestamps: true });
export const Invoice = model<IInvoice>("Invoice", InvoiceSchema);
