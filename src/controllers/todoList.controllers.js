import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import mongoose from "mongoose";

const getAllTodoList = asyncHandler(async (req, res) => {
  const todolists = await TodoList.find({
    createdBy: req.user.id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, todolists, "TodoLists fetched successfully"));
});

const createTodoList = asyncHandler(async (req, res) => {
  const { title } = req.body;

  const todoList = await TodoList.create({
    title,
    createdBy: req.user.id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, todoList, "TodoList created successfully"));
});

const getTodoListById = asyncHandler(async (req, res) => {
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

  return res
    .status(200)
    .json(new ApiResponse(200, todoList, "Fetched todoList successfully"));
});

const updateTodoListById = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const { todoListId } = req.params;

  if (!mongoose.isValidObjectId(todoListId)) {
    throw new ApiError(400, "Invalid TodoListId");
  }

  const todolist = await TodoList.findOne({
    _id: todoListId,
    createdBy: req.user.id,
  });

  if (!todolist) {
    throw new ApiError(404, "TodoList not found");
  }

  todolist.title = title;
  await todolist.save();

  return res
    .status(200)
    .json(new ApiResponse(200, todolist, "TodoList updated successfully"));
});

const deleteTodoListById = asyncHandler(async (req, res) => {
  const { todoListId } = req.params;

  if (!mongoose.isValidObjectId(todoListId)) {
    throw new ApiError(400, "Invalid TodoListId");
  }

  const todolist = await TodoList.findOneAndDelete({
    _id: todoListId,
    createdBy: req.user.id,
  });

  if (!todolist) {
    throw new ApiError(404, "TodoList not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, todolist, "TodoList deleted successfully"));
});

export {
  getAllTodoList,
  createTodoList,
  getTodoListById,
  updateTodoListById,
  deleteTodoListById,
};
