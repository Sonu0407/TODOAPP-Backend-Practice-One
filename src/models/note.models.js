import mongoose, { Schema } from "mongoose";

const todoListNoteSchema = new Schema(
  {
    todolist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TodoList",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const TodoListNote = mongoose.model("TodoListNote", todoListNoteSchema);
