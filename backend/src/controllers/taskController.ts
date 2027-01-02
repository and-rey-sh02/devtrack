import type { Request, Response } from "express";
import * as taskService from "../services/taskService.js";
import type { CreateTaskBody, UpdateTaskBody } from "../schemas/taskSchema.js";
import { AppError } from "../errors/AppError.js";

type TaskParams = {
  id: string;
};

export function getTasks(req: Request, res: Response) {
  const tasks = taskService.getTasks();

  res.status(200).json(tasks);
}

export function getTaskById(req: Request<TaskParams>, res: Response) {
  const id = req.params.id;
  const task = taskService.getTaskById(id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  res.status(200).json(task);
}

export function createTask(
  req: Request<Record<string, never>, unknown, CreateTaskBody>,
  res: Response,
) {
  const task = taskService.createTask(req.body);

  res.status(201).json(task);
}

export function updateTask(
  req: Request<TaskParams, unknown, UpdateTaskBody>,
  res: Response,
) {
  const id = req.params.id;
  const updatedTask = taskService.updateTask(id, req.body);

  if (!updatedTask) {
    throw new AppError("Task not found", 404);
  }

  res.status(200).json(updatedTask);
}

export function deleteTask(req: Request<TaskParams>, res: Response) {
  const id = req.params.id;
  const isDeleted = taskService.deleteTask(id);

  if (!isDeleted) {
    throw new AppError("Task not found", 404);
  }

  res.status(204).send();
}