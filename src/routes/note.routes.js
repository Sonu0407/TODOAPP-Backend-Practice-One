import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createNote,
  deleteNoteById,
  getAllNotesByTodoLists,
  getNoteById,
  updateNoteById,
} from "../controllers/note.controllers.js";
import {
  userCreateTodoListNote,
  userUpdateTodoListNote,
} from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.route("/todolist/:todoListId").get(verifyJWT, getAllNotesByTodoLists);
router
  .route("/:todoListId")
  .post(verifyJWT, userCreateTodoListNote(), validate, createNote);
router.route("/:todoListNoteId").get(verifyJWT, getNoteById);
router
  .route("/:todoListNoteId")
  .patch(verifyJWT, userUpdateTodoListNote(), validate, updateNoteById);
router.route("/:todoListNoteId").delete(verifyJWT, deleteNoteById);

export default router;
