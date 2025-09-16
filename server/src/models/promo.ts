import { Schema, model, Document } from "mongoose";

export type PromoType = "text" | "brand" | "banner";

export interface IPromoCard extends Document {
  key: string;
  type: PromoType;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  order: number;
}

const PromoCardSchema = new Schema<IPromoCard>(
  {
    key: { type: String, unique: true, required: true },
    type: { type: String, enum: ["text", "brand", "banner"], required: true },
    title: { type: String, required: true },
    subtitle: String,
    ctaLabel: String,
    ctaHref: String,
    imageUrl: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const PromoCard = model<IPromoCard>("PromoCard", PromoCardSchema);
