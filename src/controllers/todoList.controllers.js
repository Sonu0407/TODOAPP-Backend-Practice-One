import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import mongoose from "mongoose";

const getAllTodoList = asyncHandler(async (req, res) => {
  // TODO
});

const createTodoList = asyncHandler(async (req, res) => {
  const { title } = req.body;

  const todolist = await TodoList.create({
    title,
    createdBy: mongoose.Types.ObjectId(req.user?.id),
  });

  return res
    .status(201)
    .json(new ApiResponse(200, todolist, "TodoList created successfully"));
});

const getTodoListById = asyncHandler(async (req, res) => {
  // TODO
});

const updateTodoListById = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const { todoListId } = req.params;

  const todolist = await TodoList.findByIdAndUpdate(
    todoListId,
    {
      title,
    },
    { new: true },
  );

  if (!todolist) {
    throw new ApiError(404, "TodoList not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, todolist, "TodoList updated successfully"));
});

const deleteTodoListById = asyncHandler(async (req, res) => {
  const { todoListId } = req.params;

  const todolist = await TodoList.findByIdAndDelete(todoListId);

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
