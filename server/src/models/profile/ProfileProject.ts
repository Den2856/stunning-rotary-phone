import { Schema, model, Types, Document } from "mongoose";

export interface IProfileProject extends Document {
  owner: Types.ObjectId;
  title: string;
  subtitle?: string;
  coverUrl?: string;
  members?: string[];
}

const ProfileProjectSchema = new Schema<IProfileProject>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    subtitle: String,
    coverUrl: String,
    members: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default model<IProfileProject>("ProfileProject", ProfileProjectSchema);
