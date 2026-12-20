import mongoose, { Schema } from "mongoose";
import {
  AvailableTaskStatuses,
  TaskStatusesEnum,
  AvailableTaskPriorities,
  TaskPrioritiesEnum,
} from "../utils/constants.js";

const taskSchema = new Schema(
  {
    todolist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TodoList",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: AvailableTaskStatuses,
      default: TaskStatusesEnum.TODO,
    },
    priority: {
      type: String,
      enum: AvailableTaskPriorities,
      default: TaskPrioritiesEnum.MEDIUM,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    attactments: {
      type: [
        {
          url: String,
          mimeType: String, // file or pdf
          size: Number,
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

export const Task = mongoose.model("Task", taskSchema);
