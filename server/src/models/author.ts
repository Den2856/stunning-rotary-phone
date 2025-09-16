import { Schema, model, Document } from "mongoose";

export type AuthorStatus = "online" | "offline";

export interface IAuthor extends Document {
  name: string;
  email: string;
  avatarUrl?: string;
  roleTitle: string;
  roleDept?: string;
  status: AuthorStatus;
  employedAt: Date;
  order: number;
}

const AuthorSchema = new Schema<IAuthor>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    avatarUrl: String,
    roleTitle: { type: String, required: true },
    roleDept: String,
    status: { type: String, enum: ["online", "offline"], default: "offline" },
    employedAt: { type: Date, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Author = model<IAuthor>("Author", AuthorSchema);
