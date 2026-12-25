import Router from "express";
import {
  createTodoList,
  deleteTodoListById,
  getAllTodoList,
  getTodoListById,
  updateTodoListById,
} from "../controllers/todoList.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userCreateTodoList, userUpdateTodoList } from "../validators/index.js";

const router = Router();

//Protected Routes
router.route("/").get(verifyJWT, getAllTodoList);
router
  .route("/")
  .post(verifyJWT, userCreateTodoList(), validate, createTodoList);
router.route("/:todoListId").get(verifyJWT, getTodoListById);
router
  .route("/:todoListId")
  .patch(verifyJWT, userUpdateTodoList(), validate, updateTodoListById);
router.route("/:todoListId").delete(verifyJWT, deleteTodoListById);

export default router;
