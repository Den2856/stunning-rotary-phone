import { Schema, model, Document } from "mongoose";

export type TinyStatKey = "users" | "clicks" | "sales" | "items";

export interface ITinyStat {
  key: TinyStatKey;
  label: string;
  value: number;
  suffix?: string;
}

export interface IActivity extends Document {
  key: "active_users";
  bars: number[];
  deltaText: string;
  stats: ITinyStat[];
}

const TinyStatSchema = new Schema<ITinyStat>({
  key: { type: String, required: true },
  label: { type: String, required: true },
  value: { type: Number, required: true },
  suffix: String,
});

const ActivitySchema = new Schema<IActivity>(
  {
    key: { type: String, required: true, unique: true, default: "active_users" },
    bars: { type: [Number], required: true, default: [] },
    deltaText: { type: String, required: true },
    stats: { type: [TinyStatSchema], required: true, default: [] },
  },
  { timestamps: true }
);

export const Activity = model<IActivity>("Activity", ActivitySchema);
