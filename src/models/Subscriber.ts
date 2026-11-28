import mongoose, { Schema, Model } from "mongoose";
import type { SubscriberDTO } from "@/lib/types";

const SubscriberSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    subscribedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Subscriber: Model<SubscriberDTO> =
  (mongoose.models.Subscriber as Model<SubscriberDTO>) ||
  mongoose.model<SubscriberDTO>("Subscriber", SubscriberSchema);

export default Subscriber;
