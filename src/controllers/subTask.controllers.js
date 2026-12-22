import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";

const getAllSubTasksByTasks = asyncHandler(async (req, res) => {
  // TODO
});

const createSubTask = asyncHandler(async (req, res) => {
  // TODO
});

const updateSubTaskById = asyncHandler(async (req, res) => {
  // TODO
});

const deleteSubTaskById = asyncHandler(async (req, res) => {
  // TODO
});

export {
  getAllSubTasksByTasks,
  createSubTask,
  updateSubTaskById,
  deleteSubTaskById,
};
