import mongoose, { Schema } from "mongoose";

const todolistSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const TodoList = mongoose.model("TodoList", todolistSchema);
