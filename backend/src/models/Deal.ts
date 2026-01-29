import { Schema, model } from "mongoose";

const dealSchema = new Schema(
  {
    title: {
      type: String,
      required: true
    },
    isLocked: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export const Deal = model("Deal", dealSchema);
