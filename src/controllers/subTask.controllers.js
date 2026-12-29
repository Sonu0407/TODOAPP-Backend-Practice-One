import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";
import mongoose from "mongoose";

const getAllSubTasksByTasks = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid task id");
  }

  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const todoList = await TodoList.findOne({
    _id: task.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  const subTasks = await SubTask.find({
    task: taskId,
  }).sort({ createdAt: 1 }); //oldest first

  return res
    .status(200)
    .json(new ApiResponse(200, subTasks, "Sub tasks fetched successfully"));
});

const createSubTask = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const { taskId } = req.params;

  if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid task id");
  }

  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const todoList = await TodoList.findOne({
    _id: task.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  const subTask = await SubTask.create({
    task: task._id,
    title,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, subTask, "SubTask created successfully"));
});

const updateSubTaskById = asyncHandler(async (req, res) => {
  const { subTaskId } = req.params;
  const { title, isCompleted } = req.body;

  if (!mongoose.isValidObjectId(subTaskId)) {
    throw new ApiError(400, "Invalid sub task id");
  }

  const subTask = await SubTask.findById(subTaskId);

  if (!subTask) {
    throw new ApiError(404, "SubTask not found");
  }

  const task = await Task.findOne({
    _id: subTask.task,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const todoList = await TodoList.findOne({
    _id: task.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  if (title !== undefined) {
    subTask.title = title;
  }

  if (isCompleted !== undefined) {
    subTask.isCompleted = isCompleted;
  }

  await subTask.save();

  return res
    .status(200)
    .json(new ApiResponse(200, subTask, "SubTask updated successfully"));
});

const deleteSubTaskById = asyncHandler(async (req, res) => {
  const { subTaskId } = req.params;

  if (!mongoose.isValidObjectId(subTaskId)) {
    throw new ApiError(400, "Invalid sub task id");
  }

  const subTask = await SubTask.findById(subTaskId);

  if (!subTask) {
    throw new ApiError(404, "SubTask not found");
  }

  const task = await Task.findOne({
    _id: subTask.task,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const todoList = await TodoList.findOne({
    _id: task.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  await subTask.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, subTask, "SubTask deleted successfully"));
});

export {
  getAllSubTasksByTasks,
  createSubTask,
  updateSubTaskById,
  deleteSubTaskById,
};
