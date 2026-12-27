import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createTask,
  deleteTaskById,
  getAllTasksByTodoLists,
  getTaskById,
  updateTaskById,
} from "../controllers/task.controllers.js";
import {
  userCreateTaskValidator,
  userUpdateTaskValidator,
} from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.route("/todolist/:todoListId").get(verifyJWT, getAllTasksByTodoLists);
router
  .route("/:todoListId")
  .post(verifyJWT, userCreateTaskValidator(), validate, createTask);
router.route("/:taskId").get(verifyJWT, getTaskById);
router
  .route("/:taskId")
  .patch(verifyJWT, userUpdateTaskValidator(), validate, updateTaskById);
router.route("/:taskId").delete(verifyJWT, deleteTaskById);

export default router;
