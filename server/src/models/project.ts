import { Schema, model, Document } from "mongoose";

export type ProjectStatus = "working" | "done" | "canceled";

export interface IProject extends Document {
  company: string;
  logoUrl?: string;
  members: string[];
  budget: number;
  completion: number;
  status: ProjectStatus;
  order: number;
}

const ProjectSchema = new Schema<IProject>(
  {
    company: { type: String, required: true },
    logoUrl: String,
    members: { type: [String], default: [] },
    budget: { type: Number, required: true, default: 0 },
    completion: { type: Number, required: true, default: 0 },
    status: { type: String, enum: ["working", "done", "canceled"], default: "working" },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const Project = model<IProject>("Project", ProjectSchema);
