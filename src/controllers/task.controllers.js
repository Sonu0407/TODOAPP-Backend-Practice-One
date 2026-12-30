import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";
import mongoose from "mongoose";

const getAllTasksByTodoLists = asyncHandler(async (req, res) => {
  const { todoListId } = req.params;

  if (!mongoose.isValidObjectId(todoListId)) {
    throw new ApiError(400, "Invalid TodoListId");
  }

  const todoList = await TodoList.findOne({
    _id: todoListId,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  const tasks = await Task.aggregate([
    {
      // stage 01
      $match: {
        todolist: todoList._id,
      },
    },
    {
      // stage 02
      $lookup: {
        from: "subtasks",
        localField: "_id",
        foreignField: "task",
        as: "subtasks",
      },
    },
    {
      // stage 03
      $addFields: {
        totalSubTasks: {
          $size: "$subtasks",
        },
        completedSubTasks: {
          $size: {
            $filter: {
              input: "$subtasks",
              as: "st",
              cond: { $eq: ["$$st.isCompleted", true] },
            },
          },
        },
      },
    },
    {
      // stage 04
      $project: {
        title: 1,
        description: 1,
        status: 1,
        priority: 1,
        dueDate: 1,
        attachments: 1,
        totalSubTasks: 1,
        completedSubTasks: 1,
        createdAt: 1,
      },
    },
    {
      // stage 05
      $sort: {
        createdAt: -1, //newest first
      },
    },
  ]);

  return res
    .status(200)
    .json(new ApiResponse(200, tasks, "Fetched tasks successfully"));
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate, attachments } =
    req.body;
  const { todoListId } = req.params;

  if (!mongoose.isValidObjectId(todoListId)) {
    throw new ApiError(400, "Invalid TodoListId");
  }

  const todolist = await TodoList.findOne({
    _id: todoListId,
    createdBy: req.user?.id,
  });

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
    attachments,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, task, "Task created successfully"));
});

const getTaskById = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task Id");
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

  return res
    .status(200)
    .json(new ApiResponse(200, task, "Task fetched successfully"));
});

const updateTaskById = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate, attachments } =
    req.body;
  const { taskId } = req.params;

  if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task Id");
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

  if (task.title !== undefined) {
    task.title = title;
  }
  if (task.description !== undefined) {
    task.description = description;
  }
  if (task.status !== undefined) {
    task.status = status;
  }
  if (task.priority !== undefined) {
    task.priority = priority;
  }
  if (task.dueDate !== undefined) {
    task.dueDate = dueDate;
  }
  if (task.attachments !== undefined) {
    task.attachments = attachments;
  }

  await task.save();

  return res
    .status(200)
    .json(new ApiResponse(200, task, "Task updated successfully"));
});

const deleteTaskById = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task Id");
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

  await task.deleteOne();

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
