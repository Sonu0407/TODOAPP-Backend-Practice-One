import { Router } from "express";
import {
  createTodoList,
  deleteTodoListById,
  getAllTodoList,
  getTodoListById,
  updateTodoListById,
} from "../controllers/todoList.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  userCreateTodoListValidator,
  userUpdateTodoListValidator,
} from "../validators/index.js";

const router = Router();

//Protected Routes
router.route("/").get(verifyJWT, getAllTodoList);
router
  .route("/")
  .post(verifyJWT, userCreateTodoListValidator(), validate, createTodoList);
router.route("/:todoListId").get(verifyJWT, getTodoListById);
router
  .route("/:todoListId")
  .patch(
    verifyJWT,
    userUpdateTodoListValidator(),
    validate,
    updateTodoListById,
  );
router.route("/:todoListId").delete(verifyJWT, deleteTodoListById);

export default router;
