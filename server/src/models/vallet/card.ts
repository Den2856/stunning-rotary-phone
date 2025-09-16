import { Schema, model, Document } from "mongoose";

export interface IEncBlob { iv: string; tag: string; data: string; }

export interface ICard extends Document {
  holder: string;
  brand: "visa" | "mastercard" | "mir" | "amex" | "other";
  last4: string;
  expMonth: number;
  expYear: number;
  network: "VISA" | "MASTERCARD" | "MIR" | "AMEX" | "OTHER";
  numberEnc: IEncBlob;
  cvcEnc: IEncBlob;
  isDefault: boolean;
  createdAt: Date;
}

const EncSchema = new Schema<IEncBlob>({ iv: String, tag: String, data: String }, { _id: false });

const CardSchema = new Schema<ICard>(
  {
    holder: { type: String, required: true },
    brand:  { type: String, enum: ["visa","mastercard","mir","amex","other"], default: "other" },
    network:{ type: String, enum: ["VISA","MASTERCARD","MIR","AMEX","OTHER"], default: "OTHER" },
    last4:  { type: String, required: true },
    expMonth: { type: Number, min: 1, max: 12, required: true },
    expYear:  { type: Number, required: true },
    numberEnc: { type: EncSchema, required: true },
    cvcEnc:    { type: EncSchema, required: true },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Card = model<ICard>("Card", CardSchema);
