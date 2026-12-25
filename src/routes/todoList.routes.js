import Router from "express";
import {
  createTodoList,
  deleteTodoListById,
  getAllTodoList,
  getTodoListById,
  updateTodoListById,
} from "../controllers/todoList.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

//Protected Routes
router.route("/todoLists", verifyJWT, getAllTodoList);
router.route("/todoLists", verifyJWT, createTodoList);
router.route("/todoLists/:todoListId", verifyJWT, getTodoListById);
router.route("/todoLists/:todoListId", verifyJWT, updateTodoListById);
router.route("/todoLists/:todoListId", verifyJWT, updateTodoListById);
router.route("/todoLists/:todoListId", verifyJWT, deleteTodoListById);

export default router;
