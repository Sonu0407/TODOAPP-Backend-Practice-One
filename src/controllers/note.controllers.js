import { TodoList } from "../models/todolist.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoListNote } from "../models/note.models.js";
import mongoose from "mongoose";
import { User } from "../models/user.models.js";

const getAllNotesByTodoLists = asyncHandler(async (req, res) => {
  // TODO
});

const createNote = asyncHandler(async (req, res) => {
  const { content } = req.body;
  const { todoListId } = req.params;

  const todoList = await TodoList.findOne({
    _id: todoListId,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  const todoListNote = await TodoListNote.create({
    todolist: todoList._id,
    content,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(201, todoListNote, "TodoList note created successfully"),
    );
});

const getNoteById = asyncHandler(async (req, res) => {
  // TODO
});

const updateNoteById = asyncHandler(async (req, res) => {
  const { content } = req.body;
  const { todoListNoteId } = req.params;

  const todoListNote = await TodoListNote.findById(todoListNoteId);

  if (!todoListNote) {
    throw new ApiError(404, "TodoListNote not found");
  }

  const todoList = await TodoList.findOne({
    _id: todoListNote.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  todoListNote.content = content;
  await todoListNote.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, todoListNote, "TodoListNote updated successfully"),
    );
});

const deleteNoteById = asyncHandler(async (req, res) => {
  const { todoListNoteId } = req.params;

  const todoListNote = await TodoListNote.findById(todoListNoteId);

  if (!todoListNote) {
    throw new ApiError(404, "TodoListNote not found");
  }

  const todoList = await TodoList.findOne({
    _id: todoListNote.todolist,
    createdBy: req.user.id,
  });

  if (!todoList) {
    throw new ApiError(404, "TodoList not found");
  }

  await todoListNote.deleteOne();

  return res
    .status(200)
    .json(
      new ApiResponse(200, todoListNote, "TodoListNote deleted successfully"),
    );
});

export {
  getAllNotesByTodoLists,
  createNote,
  getNoteById,
  updateNoteById,
  deleteNoteById,
};
