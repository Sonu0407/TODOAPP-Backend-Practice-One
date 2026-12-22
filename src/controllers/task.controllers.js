import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";

const getAllTasksByTodoLists = asyncHandler(async (req, res) => {
  // TODO
});

const createTask = asyncHandler(async (req, res) => {
  // TODO
});

const getTaskById = asyncHandler(async (req, res) => {
  // TODO
});

const updateTaskById = asyncHandler(async (req, res) => {
  // TODO
});

const deleteTaskById = asyncHandler(async (req, res) => {
  // TODO
});

const createSubTask = asyncHandler(async (req, res) => {
  // TODO
});

const updateSubTask = asyncHandler(async (req, res) => {
  // TODO
});

const deleteSubTask = asyncHandler(async (req, res) => {
  // TODO
});

export {
  getAllTasksByTodoLists,
  createTask,
  getTaskById,
  updateTaskById,
  deleteTaskById,
  createSubTask,
  updateSubTask,
  deleteSubTask,
};
