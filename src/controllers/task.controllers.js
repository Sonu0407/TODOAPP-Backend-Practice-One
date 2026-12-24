import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";

const getAllTasksByTodoLists = asyncHandler(async (req, res) => {
  // TODO
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate, attactments } =
    req.body;
  const { todoListId } = req.params;

  const todolist = await TodoList.findById(todoListId);

  if (!todolist) {
    throw new ApiError(404, "TodoList not found");
  }

  const task = await Task.create({
    todolist,
    title,
    description,
    status,
    priority,
    dueDate,
    attactments,
  });

  return res
    .status(201)
    .json(new ApiResponse(200, task, "Task created successfully"));
});

const getTaskById = asyncHandler(async (req, res) => {
  // TODO
});

const updateTaskById = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate, attactments } =
    req.body;
  const { taskId } = req.params;

  const task = await Task.findByIdAndUpdate(
    taskId,
    {
      title,
      description,
      status,
      priority,
      dueDate,
      attactments,
    },
    { new: true },
  );

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, task, "Task updated successfully"));
});

const deleteTaskById = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.findByIdAndDelete(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, task, "Task deleted successfully"));
});

export {
  getAllTasksByTodoLists,
  createTask,
  getTaskById,
  updateTaskById,
  deleteTaskById,
};
