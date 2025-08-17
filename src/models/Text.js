import mongoose from "mongoose";

const textSchema = new mongoose.Schema(
  {
    content: { type: String, required: true, trim: true, maxlength: 10000 },
  },
  { timestamps: true }
);

export const Text = mongoose.model("Text", textSchema);
