import { Schema, model, Types, Document } from "mongoose";

export interface IUserProfile extends Document {
  owner: Types.ObjectId;
  fullName: string;
  email: string;
  avatarUrl?: string;
  location?: string;
  mobile?: string;
  social?: { twitter?: string; dribbble?: string; behance?: string };
  settings: {
    emailOnFollow: boolean;
    emailOnPostAnswer: boolean;
    emailOnMention: boolean;
    newLaunches: boolean;
    monthlyUpdates: boolean;
    subscribeNewsletter: boolean;
  };
}

const ProfileSchema = new Schema<IUserProfile>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    avatarUrl: String,
    location: String,
    mobile: String,
    social: {
      twitter: String,
      dribbble: String,
      behance: String,
    },
    settings: {
      emailOnFollow: { type: Boolean },
      emailOnPostAnswer: { type: Boolean },
      emailOnMention: { type: Boolean },
      newLaunches: { type: Boolean, default: false },
      monthlyUpdates: { type: Boolean },
      subscribeNewsletter: { type: Boolean },
    },
  },
  { timestamps: true }
);

export default model<IUserProfile>("UserProfile", ProfileSchema);
