import { Router } from "express";
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { validateBody } from "../middleware/validateBody.js";
import { createTaskSchema, updateTaskSchema } from "../schemas/taskSchema.js";

const router = Router();

router.get("/", getTasks);
router.get("/:id", getTaskById);
router.post("/", validateBody(createTaskSchema), createTask);
router.patch("/:id", validateBody(updateTaskSchema), updateTask);
router.delete("/:id", deleteTask);

export default router;
