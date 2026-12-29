import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createSubTask,
  deleteSubTaskById,
  getAllSubTasksByTasks,
  updateSubTaskById,
} from "../controllers/subTask.controllers.js";
import {
  userCreateSubTaskValidator,
  userUpdateSubTaskValidator,
} from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.route("/tasks/:taskId").get(verifyJWT, getAllSubTasksByTasks);
router
  .route("/:taskId")
  .post(verifyJWT, userCreateSubTaskValidator(), validate, createSubTask);
router
  .route("/:subTaskId")
  .patch(verifyJWT, userUpdateSubTaskValidator(), validate, updateSubTaskById);
router.route("/:subTaskId").delete(verifyJWT, deleteSubTaskById);

export default router;
