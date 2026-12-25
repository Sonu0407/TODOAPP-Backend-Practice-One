import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { TodoList } from "../models/todolist.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";

const getAllSubTasksByTasks = asyncHandler(async (req, res) => {
  // TODO
});

const createSubTask = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const { taskId } = req.params;

  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const subTask = await SubTask.create({
    task,
    title,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, subTask, "SubTask created successfully"));
});

const updateSubTaskById = asyncHandler(async (req, res) => {
  const { subTaskId } = req.params;
  const { title } = req.body;

  const subTask = await SubTask.findByIdAndUpdate(
    subTaskId,
    {
      title,
    },
    {
      new: true,
    },
  );

  if (!subTask) {
    throw new ApiError(404, "SubTask not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, subTask, "SubTask updated successfully"));
});

const deleteSubTaskById = asyncHandler(async (req, res) => {
  const { subTaskId } = req.params;

  const subTask = await SubTask.findByIdAndDelete(subTaskId);

  if (!subTask) {
    throw new ApiError(404, "SubTask not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, subTask, "SubTask deleted successfully"));
});

export {
  getAllSubTasksByTasks,
  createSubTask,
  updateSubTaskById,
  deleteSubTaskById,
};
