import { TodoList } from "../models/todolist.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";

const getAllNotesByTodoLists = asyncHandler(async (req, res) => {
  // TODO
});

const createNote = asyncHandler(async (req, res) => {
  // TODO
});

const getNoteById = asyncHandler(async (req, res) => {
  // TODO
});

const updateNoteById = asyncHandler(async (req, res) => {
  // TODO
});

const deleteNoteById = asyncHandler(async (req, res) => {
  // TODO
});

export {
  getAllNotesByTodoLists,
  createNote,
  getNoteById,
  updateNoteById,
  deleteNoteById,
};
