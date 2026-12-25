import { describe, it, expect, afterEach, vi  } from "vitest";
import { createTask, deleteTask, updateTask, filterTasks, searchTasks, sortTasks, getTaskStatistics } from "./taskService";
import { type Task, type CreateTaskInput, type UpdateTaskInput, type TaskFilters } from "../types/task";

function createMockTask(overrides: Partial<Task> = {}): Task {
    return {
        id: "1",
        title: "Learn React",
        description: "Practice hooks",
        status: "todo",
        priority: "medium",
        createdAt: "2026-01-01T10:00:00.000Z",
        updatedAt: "2026-01-01T10:00:00.000Z",
        ...overrides
    }; 
}

describe("createTask", () => {

    it("should create a task with valid input", () => {

        const testTask: CreateTaskInput = {
            title: "Learn TypeScript",
            description: "Practice utility types",
            priority: "high"
        }

        const result = createTask(testTask);
        const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

        expect(result.id).toMatch(uuidPattern);
        expect(result.title).toBe("Learn TypeScript");
        expect(result.description).toBe("Practice utility types");
        expect(result.priority).toBe("high");
        expect(result.status).toBe("todo");
        expect(result.createdAt).toBeDefined();
        expect(result.updatedAt).toBeDefined();      
        expect(result.createdAt).toBe(result.updatedAt);
    });

    it("should trim task title", () => {

        const testTask: CreateTaskInput = {
            title: "   Learn TypeScript  " 
        }

        const result = createTask(testTask);

        expect(result.title).toBe("Learn TypeScript");
    });

    it("should set default priority when not provided", () => {

        const testTask: CreateTaskInput = {
            title: "Learn TypeScript" 
        }

        const result = createTask(testTask);

        expect(result.priority).toBe("medium");
        
    });

    it("should preserve the provided priority", () => {

        const testTask: CreateTaskInput = {
            title: "Learn TypeScript",
            priority: "low"
        }

        const result = createTask(testTask);

        expect(result.priority).toBe("low");
    });

    it("should create a task without description", () => {

        const testTask: CreateTaskInput = {
            title: "Learn TypeScript",
        }

        const result = createTask(testTask);

        expect(result.description).toBeUndefined();
    });

    it("should throw an error when title is empty", () => {

        const testTask: CreateTaskInput = {
            title: "",
        }

        expect(() => createTask(testTask)).toThrow("Title is required");
    });

    it("should throw an error when title contains only whitespace", () => {

        const testTask: CreateTaskInput = {
            title: "   ",
        }

        expect(() => createTask(testTask)).toThrow("Title is required");

    });

    it("should not mutate the input object", () => {

        const testTask: CreateTaskInput = {
            title: "   Learn TypeScript   "
        };

        const original = { ...testTask };

        createTask(testTask);

        expect(testTask).toEqual(original);
    });

});

describe("updateTask", () => {

    it("should update task properties", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "Learn TypeScript",
            description: "Practice utility types",
            status: "in_progress",
            priority: "high"
        };

        const result = updateTask(task, updates);

        expect(result.title).toBe("Learn TypeScript");
        expect(result.description).toBe("Practice utility types");
        expect(result.status).toBe("in_progress");
        expect(result.priority).toBe("high");
    });

    it("should preserve unchanged properties", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "Learn TypeScript"
        };

        const result = updateTask(task, updates);

        expect(result.title).toBe("Learn TypeScript");
        expect(result.description).toBe("Practice hooks");
        expect(result.status).toBe("todo");
        expect(result.priority).toBe("medium");
    });

    it("should trim updated title", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "   Learn TypeScript   "
        };

        const result = updateTask(task, updates);

        expect(result.title).toBe("Learn TypeScript");
    });

    it("should throw an error when title is empty", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: ""
        };

        expect(() => updateTask(task, updates)).toThrow("Title is required");
    });

    it("should throw an error when title contains only whitespace", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "   "
        };

        expect(() => updateTask(task, updates)).toThrow("Title is required");

    });

    it("should clear task description", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            description: undefined
        };

        const result = updateTask(task, updates);

        expect(result.description).toBeUndefined();
    });
    
    it("should preserve required properties when updates are undefined", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: undefined,
            status: undefined,
            priority: undefined
        };

        const result = updateTask(task, updates);

        expect(result.title).toBe("Learn React");
        expect(result.status).toBe("todo");
        expect(result.priority).toBe("medium");
    });

    it("should preserve id and createdAt", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "Learn TypeScript",
        };

        const result = updateTask(task, updates);

        expect(result.title).toBe("Learn TypeScript");
        expect(result.id).toBe(task.id);
        expect(result.createdAt).toBe(task.createdAt);
    });

    it("should update updatedAt", () => {

        const task = createMockTask();

        const updates: UpdateTaskInput = {
            title: "Learn TypeScript",
        };

        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-02-01T10:00:00.000Z"));

        const result = updateTask(task, updates);

        expect(result.updatedAt).toBe("2026-02-01T10:00:00.000Z");
    });

    it("should not mutate input objects", () => {

        const task = createMockTask();
        const originalTask = { ...task };

        const updates: UpdateTaskInput = {
            title: "Learn TypeScript",
        };
        const originalUpdates = { ...updates };

        const result = updateTask(task, updates);


        expect(task).toEqual(originalTask);
        expect(updates).toEqual(originalUpdates);
        expect(result).not.toBe(task);
    });

    afterEach(() => {
        vi.useRealTimers();
    });
});

describe("deleteTask", () => {

    it("should delete a task by id", () => {

        const overrides = [{id: "1"}, {id: "2"}, {id: "3"}];
        
        const tasks = overrides.map(task => createMockTask(task));

        const result = deleteTask(tasks, "2");

        expect(result).toHaveLength(2);
        expect(result.find(task => task.id === "2")).toBeUndefined();
    });

    it("should preserve remaining tasks", () => {

        const overrides = [
            {id: "1", title: "title 1"}, 
            {id: "2", title: "title 2"}, 
            {id: "3", title: "title 3"}
        ];

        const tasks = overrides.map(task => createMockTask(task));

        const expected = [tasks[0], tasks[2]];
        
        const result = deleteTask(tasks, "2");

        expect(result).toEqual(expected);
    });

    it("should return unchanged content when id does not exist", () => {

        const overrides = [
            {id: "1", title: "title 1"}, 
            {id: "2", title: "title 2"}, 
            {id: "3", title: "title 3"}
        ];

        const tasks = overrides.map(task => createMockTask(task));
        
        const result = deleteTask(tasks, "99");

        expect(result).toEqual(tasks);
        expect(result).not.toBe(tasks);
    });

    it("should handle an empty array", () => {

        const tasks: Task[] = [];

        const result = deleteTask(tasks, "1");

        expect(result).toEqual([]);
        expect(result).not.toBe(tasks);
    });

    it("should not mutate the original array", () => {

        const overrides = [
            {id: "1" }, 
            {id: "2" }, 
            {id: "3" }
        ];
  
        const tasks = overrides.map(task => createMockTask(task));

        const expected = tasks.map(task => ({ ...task }));

        const result = deleteTask(tasks, "2");

        expect(tasks).toEqual(expected);
        expect(result).not.toBe(tasks);
    });

});

describe("filterTasks", () => {

    function createFilterMockTasks(): Task[] {
        const overrides: Partial<Task>[] = [
            { id: "1", status: "todo", priority: "high" },
            { id: "2", status: "done", priority: "medium" },
            { id: "3", status: "todo", priority: "low" },
            { id: "4", status: "in_progress", priority: "high" }
        ];

        return overrides.map(task => createMockTask(task));
    }

    it("should filter tasks by status", () => {
        const tasks = createFilterMockTasks();
        const filters: TaskFilters = { status: "todo" };

        const result = filterTasks(tasks, filters);

        expect(result).toEqual([tasks[0], tasks[2]]);
    });

    it("should filter tasks by priority", () => {
        const tasks = createFilterMockTasks();
        const filters: TaskFilters = { priority: "high" };

        const result = filterTasks(tasks, filters);

        expect(result).toEqual([tasks[0], tasks[3]]);
    });

    it("should filter tasks by status and priority", () => {
        const tasks = createFilterMockTasks();
        const filters: TaskFilters = {
            status: "todo",
            priority: "high"
        };

        const result = filterTasks(tasks, filters);

        expect(result).toEqual([tasks[0]]);
    });

    it("should return all tasks when filters are empty", () => {
        const tasks = createFilterMockTasks();

        const result = filterTasks(tasks, {});

        expect(result).toEqual(tasks);
        expect(result).not.toBe(tasks);
    });

    it("should return an empty array when no tasks match", () => {
        const tasks = createFilterMockTasks();
        const filters: TaskFilters = {
            status: "done",
            priority: "high"
        };

        const result = filterTasks(tasks, filters);

        expect(result).toEqual([]);
    });

    it("should handle an empty array", () => {
        const tasks: Task[] = [];

        const result = filterTasks(tasks, {});

        expect(result).toEqual([]);
        expect(result).not.toBe(tasks);
    });

    it("should not mutate the original array", () => {
        const tasks = createFilterMockTasks();
        const expected = tasks.map(task => ({ ...task }));

        const result = filterTasks(tasks, { status: "todo" });

        expect(tasks).toEqual(expected);
        expect(result).not.toBe(tasks);
    });

});

describe("searchTasks", () => {
    function createSearchMockTasks(): Task[] {
        const overrides: Partial<Task>[] = [
            {
                id: "1",
                title: "Learn React",
                description: "Practice hooks"
            },
            {
                id: "2",
                title: "Learn TypeScript",
                description: "Build React components"
            },
            {
                id: "3",
                title: "Learn Node.js",
                description: "Build REST API"
            },
            {
                id: "4",
                title: "React Project",
                description: undefined
            }
        ];

        return overrides.map(task => createMockTask(task));
    }

    it("should search tasks by title", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "TypeScript");

        expect(result).toEqual([tasks[1]]);
    });

    it("should search tasks by description", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "hooks");

        expect(result).toEqual([tasks[0]]);
    });

    it("should search tasks by title or description", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "React");

        expect(result).toEqual([
            tasks[0],
            tasks[1],
            tasks[3]
        ]);
    });

    it("should perform case-insensitive search", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "REACT");

        expect(result).toEqual([
            tasks[0],
            tasks[1],
            tasks[3]
        ]);
    });

    it("should trim the search query", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "  react  ");

        expect(result).toEqual([
            tasks[0],
            tasks[1],
            tasks[3]
        ]);
    });

    it("should return all tasks when query is empty", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "");

        expect(result).toEqual(tasks);
        expect(result).not.toBe(tasks);
    });

    it("should handle a whitespace-only query", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "   ");

        expect(result).toEqual(tasks);
    });

    it("should handle tasks without description", () => {
        const task = createMockTask({
            title: "Learn React",
            description: undefined
        });

        expect(searchTasks([task], "react")).toEqual([task]);
        expect(searchTasks([task], "node")).toEqual([]);
    });

    it("should return an empty array when no tasks match", () => {
        const tasks = createSearchMockTasks();

        const result = searchTasks(tasks, "xyz123");

        expect(result).toEqual([]);
    });

    it("should handle an empty array", () => {
        const tasks: Task[] = [];

        const result = searchTasks(tasks, "react");

        expect(result).toEqual([]);
        expect(result).not.toBe(tasks);
    });

    it("should not mutate the original array", () => {
        const tasks = createSearchMockTasks();
        const expected = tasks.map(task => ({ ...task }));

        const result = searchTasks(tasks, "react");

        expect(tasks).toEqual(expected);
        expect(result).not.toBe(tasks);
    });
});

describe("sortTasks", () => {
    function createSortMockTasks(): Task[] {
        const overrides: Partial<Task>[] = [
            {
                id: "1",
                title: "Learn React",
                priority: "medium",
                createdAt: "2026-01-03T10:00:00.000Z"
            },
            {
                id: "2",
                title: "Build API",
                priority: "high",
                createdAt: "2026-01-01T10:00:00.000Z"
            },
            {
                id: "3",
                title: "Create Database",
                priority: "low",
                createdAt: "2026-01-04T10:00:00.000Z"
            },
            {
                id: "4",
                title: "Write Tests",
                priority: "high",
                createdAt: "2026-01-02T10:00:00.000Z"
            }
        ];

        return overrides.map(task => createMockTask(task));
    }

    it("should sort by priority ascending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "priority",
            direction: "asc"
        });

        expect(result.map(task => task.id))
            .toEqual(["3", "1", "2", "4"]);
    });

    it("should sort by priority descending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "priority",
            direction: "desc"
        });

        expect(result.map(task => task.id))
            .toEqual(["2", "4", "1", "3"]);
    });

    it("should sort by title ascending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "title",
            direction: "asc"
        });

        expect(result.map(task => task.id))
            .toEqual(["2", "3", "1", "4"]);
    });

    it("should sort by title descending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "title",
            direction: "desc"
        });

        expect(result.map(task => task.id))
            .toEqual(["4", "1", "3", "2"]);
    });

    it("should sort by date ascending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "createdAt",
            direction: "asc"
        });

        expect(result.map(task => task.id))
            .toEqual(["2", "4", "1", "3"]);
    });

    it("should sort by date descending", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "createdAt",
            direction: "desc"
        });

        expect(result.map(task => task.id))
            .toEqual(["3", "1", "4", "2"]);
    });

    it("should preserve order of equal priorities", () => {
        const tasks = createSortMockTasks();

        const result = sortTasks(tasks, {
            sortBy: "priority",
            direction: "desc"
        });

        const highPriorityTasks = result.filter(
            task => task.priority === "high"
        );

        expect(highPriorityTasks.map(task => task.id))
            .toEqual(["2", "4"]);
    });

    it("should handle an empty array", () => {
        const tasks: Task[] = [];

        const result = sortTasks(tasks, {
            sortBy: "priority",
            direction: "asc"
        });

        expect(result).toEqual([]);
        expect(result).not.toBe(tasks);
    });

    it("should not mutate the original array", () => {
        const tasks = createSortMockTasks();
        const originalTasks = tasks.map(task => ({ ...task }));

        const result = sortTasks(tasks, {
            sortBy: "priority",
            direction: "desc"
        });

        expect(tasks).toEqual(originalTasks);
        expect(result).not.toBe(tasks);
    });
});

describe("getTaskStatistics", () => {
    function createStatisticsMockTasks(): Task[] {
        const overrides: Partial<Task>[] = [
            { id: "1", status: "todo", priority: "high" },
            { id: "2", status: "done", priority: "medium" },
            { id: "3", status: "in_progress", priority: "low" },
            { id: "4", status: "done", priority: "high" },
            { id: "5", status: "todo", priority: "medium" }
        ];

        return overrides.map(task => createMockTask(task));
    }

    it("should calculate total number of tasks", () => {
        const tasks = createStatisticsMockTasks();

        const result = getTaskStatistics(tasks);

        expect(result.total).toBe(5);
    });

    it("should count tasks by status", () => {
        const tasks = createStatisticsMockTasks();

        const result = getTaskStatistics(tasks);

        expect(result.byStatus).toEqual({
            todo: 2,
            in_progress: 1,
            done: 2
        });
    });

    it("should count tasks by priority", () => {
        const tasks = createStatisticsMockTasks();

        const result = getTaskStatistics(tasks);

        expect(result.byPriority).toEqual({
            low: 1,
            medium: 2,
            high: 2
        });
    });

    it("should calculate completion rate", () => {
        const tasks = createStatisticsMockTasks();

        const result = getTaskStatistics(tasks);

        expect(result.completionRate).toBe(40);
    });

    it("should return 100 percent when all tasks are done", () => {
        const tasks = [
            createMockTask({ id: "1", status: "done" }),
            createMockTask({ id: "2", status: "done" })
        ];

        const result = getTaskStatistics(tasks);

        expect(result.completionRate).toBe(100);
    });

    it("should return zero percent when no tasks are done", () => {
        const tasks = [
            createMockTask({ id: "1", status: "todo" }),
            createMockTask({ id: "2", status: "in_progress" })
        ];

        const result = getTaskStatistics(tasks);

        expect(result.completionRate).toBe(0);
    });

    it("should calculate fractional completion rate", () => {
        const tasks = [
            createMockTask({ id: "1", status: "done" }),
            createMockTask({ id: "2", status: "todo" }),
            createMockTask({ id: "3", status: "todo" })
        ];

        const result = getTaskStatistics(tasks);

        expect(result.completionRate).toBeCloseTo(33.333333, 5);
    });

    it("should handle an empty array", () => {
        const result = getTaskStatistics([]);

        expect(result).toEqual({
            total: 0,
            byStatus: {
                todo: 0,
                in_progress: 0,
                done: 0
            },
            byPriority: {
                low: 0,
                medium: 0,
                high: 0
            },
            completionRate: 0
        });
    });

    it("should not mutate input tasks", () => {
        const tasks = createStatisticsMockTasks();
        const originalTasks = tasks.map(task => ({ ...task }));

        getTaskStatistics(tasks);

        expect(tasks).toEqual(originalTasks);
    });

    it("should calculate independent statistics on each call", () => {
        const tasks = createStatisticsMockTasks();

        const first = getTaskStatistics(tasks);
        const second = getTaskStatistics(tasks);

        expect(first).toEqual(second);
        expect(first).not.toBe(second);
        expect(first.byStatus).not.toBe(second.byStatus);
        expect(first.byPriority).not.toBe(second.byPriority);
    });
});