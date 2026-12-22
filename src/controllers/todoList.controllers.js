import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";

const getAllTodoList = asyncHandler(async (req, res) => {
  // TODO
});
const createTodoList = asyncHandler(async (req, res) => {
  // TODO
});
const getTodoListById = asyncHandler(async (req, res) => {
  // TODO
});
const updateTodoListById = asyncHandler(async (req, res) => {
  // TODO
});
const deleteTodoListById = asyncHandler(async (req, res) => {
  // TODO
});

export {
  getAllTodoList,
  createTodoList,
  getTodoListById,
  updateTodoListById,
  deleteTodoListById,
};
