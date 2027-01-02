import { z } from "zod";
import { TASK_PRIORITIES, TASK_STATUSES } from "../types/task.js";

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().optional(),
  priority: z.enum(TASK_PRIORITIES).optional(),
});

export const updateTaskSchema = createTaskSchema
  .partial()
  .extend({
    status: z.enum(TASK_STATUSES).optional(),
});

export type CreateTaskBody = z.infer<typeof createTaskSchema>;
export type UpdateTaskBody = z.infer<typeof updateTaskSchema>;