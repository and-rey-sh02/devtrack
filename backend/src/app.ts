import express from "express";
import cors from "cors";
import { tasks } from "./data/mockTasks.js";
import { TASK_PRIORITIES, TASK_STATUSES, type Task } from "./types/task.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const timestamp = new Date().toISOString();
  res.status(200).json({
    status: "ok",
    message: "DevTrack API is running",
    timestamp,
  });
});

app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const id = req.params.id;
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  res.status(200).json(task);
});

app.post("/api/tasks", (req, res) => {
  const { title, description, priority } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({
      message: "Title is required",
    });
    return;
  }

  const taskPriority = priority === undefined ? "medium" : priority;

  if (!TASK_PRIORITIES.includes(taskPriority)) {
    res.status(400).json({
      message: "Invalid task priority",
    });
    return;
  }

  if (description !== undefined && typeof description !== "string") {
    res.status(400).json({
      message: "Invalid task description",
    });
    return;
  }

  const timestamp = new Date().toISOString();

  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    ...(description !== undefined ? { description } : {}),
    status: "todo",
    priority: taskPriority,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  tasks.push(task);

  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const id = req.params.id;
  const taskIndex = tasks.findIndex((task) => task.id === id);
  const { title, description, priority, status } = req.body ?? {};

  if (taskIndex === -1) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    res.status(400).json({
      message: "Title is required",
    });
    return;
  }

  if (description !== undefined && typeof description !== "string") {
    res.status(400).json({
      message: "Invalid task description",
    });
    return;
  }

  if (priority !== undefined && !TASK_PRIORITIES.includes(priority)) {
    res.status(400).json({
      message: "Invalid task priority",
    });
    return;
  }

  if (status !== undefined && !TASK_STATUSES.includes(status)) {
    res.status(400).json({
      message: "Invalid task status",
    });
    return;
  }

  const currentTask = tasks[taskIndex];

  if (!currentTask) {
    res.status(404).json({
      message: "Task not found",
    });
    return;
  }

  const updatedTask = {
    ...currentTask,
    title: title?.trim() ?? currentTask.title,
    description: description ?? currentTask.description,
    priority: priority ?? currentTask.priority,
    status: status ?? currentTask.status,
    updatedAt: new Date().toISOString(),
  };

  tasks[taskIndex] = updatedTask;

  res.status(200).json(updatedTask);
});

app.delete("/api/tasks/:id", (req, res) => {
    const id = req.params.id;
    const taskIndex = tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
        res.status(404).json({ message: "Task not found" });
        return;
    }

    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

export default app;
