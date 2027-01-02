import { randomUUID } from "node:crypto";
import { tasks } from "../data/mockTasks.js";
import type { CreateTaskBody, UpdateTaskBody } from "../schemas/taskSchema.js";
import type { Task } from "../types/task.js";

export function getTasks(): Task[] {
  return tasks;
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function createTask(data: CreateTaskBody): Task {
  const { title, description, priority } = data;
  const timestamp = new Date().toISOString();

  const task: Task = {
    id: randomUUID(),
    title: title.trim(),
    ...(description !== undefined ? { description } : {}),
    status: "todo",
    priority: priority ?? "medium",
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  tasks.push(task);

  return task;
}

export function updateTask(
  id: string,
  data: UpdateTaskBody,
): Task | undefined {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return undefined;
  }

  const currentTask = tasks[taskIndex];

  if (!currentTask) {
    return undefined;
  }

  const { title, description, priority, status } = data;

  const updatedTask: Task = {
    ...currentTask,
    title: title?.trim() ?? currentTask.title,
    ...(description !== undefined ? { description } : {}),
    priority: priority ?? currentTask.priority,
    status: status ?? currentTask.status,
    updatedAt: new Date().toISOString(),
  };

  tasks[taskIndex] = updatedTask;

  return updatedTask;
}

export function deleteTask(id: string): boolean {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return false;
  }

  tasks.splice(taskIndex, 1);

  return true;
}
