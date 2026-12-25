import type { Task } from "../types/task";

export const tasks: Task[] = [
    {
        id: "1",
        title: "First task",
        description: "this my first task",
        status: "todo",
        priority: "low",
        createdAt: "2026-12-18T10:00:00.000Z",
        updatedAt: "2026-12-18T10:00:00.000Z"
    },
    {
        id: "2",
        title: "Second task",
        status: "in_progress",
        priority: "medium",
        createdAt: "2026-12-19T10:00:00.000Z",
        updatedAt: "2026-12-19T10:00:00.000Z"
    },
    {
        id: "3",
        title: "Task 3",
        status: "done",
        priority: "high",
        createdAt: "2026-12-20T10:00:00.000Z",
        updatedAt: "2026-12-20T10:00:00.000Z"
    },
    {
        id: "4",
        title: "Task 4",
        status: "todo",
        priority: "medium",
        createdAt: "2026-12-21T10:00:00.000Z",
        updatedAt: "2026-12-21T10:00:00.000Z"
    },
    {
        id: "5",
        title: "Task 5",
        status: "in_progress",
        priority: "medium",
        createdAt: "2026-12-22T10:00:00.000Z",
        updatedAt: "2026-12-22T10:00:00.000Z"
    }
];