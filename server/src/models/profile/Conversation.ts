import { Schema, model, Types, Document } from "mongoose";

export interface IConversation extends Document {
  owner: Types.ObjectId;
  fromName: string;
  fromAvatar?: string;
  preview: string;
  createdAt: Date;
}

const ConversationSchema = new Schema<IConversation>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fromName: { type: String, required: true },
    fromAvatar: String,
    preview: { type: String, required: true },
  },
  { timestamps: true }
);

export default model<IConversation>("Conversation", ConversationSchema);
