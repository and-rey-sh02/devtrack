import { type Task } from "../types/task.js";

export const tasks: Task[] = [
  {
    id: "1",
    title: "Create project structure",
    description: "Initialize frontend and backend",
    status: "done",
    priority: "high",
    createdAt: "2026-12-27T10:00:00Z",
    updatedAt: "2026-12-27T12:00:00Z",
  },
  {
    id: "2",
    title: "Implement REST API",
    description: "Create CRUD endpoints for tasks",
    status: "in_progress",
    priority: "medium",
    createdAt: "2026-12-28T10:00:00Z",
    updatedAt: "2026-12-29T10:00:00Z",
  },
  {
    id: "3",
    title: "Write documentation",
    description: "Prepare project documentation",
    status: "todo",
    priority: "low",
    createdAt: "2026-12-29T10:00:00Z",
    updatedAt: "2026-12-29T10:00:00Z",
  },
];
