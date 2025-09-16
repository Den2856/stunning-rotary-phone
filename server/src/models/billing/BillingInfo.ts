import { Schema, model, Types, Document } from "mongoose";

export interface IBillingInfo extends Document {
  owner: Types.ObjectId;
  fullName: string;
  company: string;
  email: string;
  vat: string;
  createdAt: Date;
  updatedAt: Date;
}

const BillingInfoSchema = new Schema<IBillingInfo>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", index: true, required: true },
    fullName: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    vat: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default model<IBillingInfo>("BillingInfo", BillingInfoSchema);
