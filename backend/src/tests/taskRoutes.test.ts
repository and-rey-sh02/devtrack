import request from "supertest";
import express from "express";
import { describe, it, expect, beforeEach, vi } from "vitest";

import app from "../app.js";
import { tasks } from "../data/mockTasks.js";
import { errorMiddleware } from "../middleware/errorMiddleware.js";

const initialTasks = structuredClone(tasks);

beforeEach(() => {
  tasks.splice(0, tasks.length, ...structuredClone(initialTasks));
});

describe("Health API", () => {
  it("should return API health status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });
});

// GET
describe("Tasks API — GET", () => {
  it("should return all tasks", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(3);
  });

  it("should return task by ID", async () => {
    const response = await request(app).get("/api/tasks/1");

    expect(response.status).toBe(200);
    expect(response.body.id).toBe("1");
    expect(response.body).toHaveProperty("title");
  });

  it("should return 404 when task does not exist", async () => {
    const response = await request(app).get("/api/tasks/999");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
  });
});

// POST
describe("Tasks API — POST", () => {
  it("should create a task", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "Learn PostgreSQL",
      description: "Database fundamentals",
      priority: "high",
    });

    expect(response.status).toBe(201);

    expect(response.body).toMatchObject({
      title: "Learn PostgreSQL",
      description: "Database fundamentals",
      priority: "high",
      status: "todo",
    });

    expect(response.body.id).toBeDefined();
    expect(response.body.createdAt).toBeDefined();
    expect(response.body.updatedAt).toBeDefined();

    expect(tasks).toHaveLength(4);
  });

  it("should use default priority", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "New task" });

    expect(response.status).toBe(201);
    expect(response.body.priority).toBe("medium");
    expect(response.body.status).toBe("todo");
  });

  it("should trim task title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "  Learn Prisma  " });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe("Learn Prisma");
  });

  it("should reject empty title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "   " });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
    expect(tasks).toHaveLength(3);
  });

  it("should reject missing title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ priority: "high" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });

  it("should reject invalid priority", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "Invalid task",
      priority: "urgent",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });

  it("should ignore unknown fields", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "New task",
      status: "done",
      customField: "unknown",
    });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("todo");
    expect(response.body).not.toHaveProperty("customField");
  });
});

// PATCH
describe("Tasks API — PATCH", () => {
  it("should update task status", async () => {
    const response = await request(app)
      .patch("/api/tasks/3")
      .send({ status: "done" });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("done");
    expect(response.body.id).toBe("3");
  });

  it("should update task title and priority", async () => {
    const response = await request(app).patch("/api/tasks/1").send({
      title: "Updated task",
      priority: "low",
    });

    expect(response.status).toBe(200);

    expect(response.body).toMatchObject({
      id: "1",
      title: "Updated task",
      priority: "low",
    });
  });

  it("should preserve unchanged fields", async () => {
    const originalTask = tasks.find((task) => task.id === "1");

    const response = await request(app)
      .patch("/api/tasks/1")
      .send({ priority: "low" });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe(originalTask?.title);
    expect(response.body.status).toBe(originalTask?.status);
    expect(response.body.createdAt).toBe(originalTask?.createdAt);
  });

  it("should reject invalid status", async () => {
    const response = await request(app)
      .patch("/api/tasks/1")
      .send({ status: "completed" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });

  it("should reject empty title", async () => {
    const response = await request(app)
      .patch("/api/tasks/1")
      .send({ title: "" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });

  it("should return 404 for missing task", async () => {
    const response = await request(app)
      .patch("/api/tasks/999")
      .send({ status: "done" });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
  });
});

// DELETE
describe("Tasks API — DELETE", () => {
  it("should delete a task", async () => {
    const response = await request(app).delete("/api/tasks/1");

    expect(response.status).toBe(204);
    expect(response.text).toBe("");
    expect(tasks).toHaveLength(2);
  });

  it("should not return deleted task", async () => {
    await request(app).delete("/api/tasks/1");

    const response = await request(app).get("/api/tasks/1");

    expect(response.status).toBe(404);
  });

  it("should return 404 for missing task", async () => {
    const response = await request(app).delete("/api/tasks/999");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
    expect(tasks).toHaveLength(3);
  });
});

// ERROR HANDLING
describe("API Error Handling", () => {
  it("should return 404 for unknown route", async () => {
    const response = await request(app).get("/api/products");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Route GET /api/products not found");
  });

  it("should handle malformed JSON", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .set("Content-Type", "application/json")
      .send('{"title":');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid JSON body");
  });

  it("should return validation error details", async () => {
    const response = await request(app).post("/api/tasks").send({ title: "" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
    expect(Array.isArray(response.body.details)).toBe(true);
    expect(response.body.details.length).toBeGreaterThan(0);
  });

  it("should handle unexpected server errors", async () => {
    const testApp = express();

    testApp.get("/error", () => {
      throw new Error("Unexpected internal error");
    });

    testApp.use(errorMiddleware);

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      const response = await request(testApp).get("/error");

      expect(response.status).toBe(500);
      expect(response.body).toEqual({
        message: "Internal server error",
      });
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
