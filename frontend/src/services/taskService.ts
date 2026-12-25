import type { Task, CreateTaskInput, UpdateTaskInput, TaskFilters, TaskPriority, TaskSortOptions, TaskStatistics } from "../types/task";

const priorityOrder: Record<TaskPriority, number> = {
    low: 1,
    medium: 2,
    high: 3
}

function normalizeTaskTitle(title: string): string {

    const trimmedTitle = title.trim();

    if(!trimmedTitle) {
        throw Error("Title is required")
    }

    return trimmedTitle;
}

export function createTask(task: CreateTaskInput): Task {

    const trimmedTitle = normalizeTaskTitle(task.title);

    const timestamp = new Date().toISOString();

    return {
        ...task,
        id: crypto.randomUUID(),
        title: trimmedTitle,
        status: "todo",
        priority: task.priority ?? "medium",
        createdAt: timestamp,
        updatedAt: timestamp
    }

}

export function updateTask(
    task: Task,
    updates: UpdateTaskInput
): Task {

    return {
        ...task,
        ...updates,
        title:  updates.title !== undefined ? normalizeTaskTitle(updates.title) : task.title,
        status: updates.status ?? task.status,
        priority: updates.priority ?? task.priority,   
        updatedAt: new Date().toISOString()                                                                                                                                                                                                                                                                                                                            
    }

}

export function deleteTask(
    tasks: Task[],
    id: string
): Task[] {

    const result = tasks.filter(task => task.id !== id);

    return result;
}

export function filterTasks(
    tasks: Task[],
    filters: TaskFilters
): Task[] {

    const result = tasks.filter(task =>
        (!filters.status || task.status === filters.status) &&
        (!filters.priority || task.priority === filters.priority)
    );

    return result;
}

export function searchTasks(
    tasks: Task[],
    query: string
): Task[] {
    
    const normalizedQuery = query.trim().toLowerCase();

    const result = tasks.filter(task =>
        (task.title.toLowerCase().includes(normalizedQuery)) ||
        (task.description?.toLowerCase().includes(normalizedQuery))
    );

    return result;
}

export function sortTasks(
    tasks: Task[],
    options: TaskSortOptions
): Task[] {

    const multiplier = options.direction === "asc" ? 1 : -1;

    switch(options.sortBy) {

        case "priority": 
            return tasks.toSorted((a, b) => 
                (priorityOrder[a.priority] - priorityOrder[b.priority]) * multiplier 
            );
        
        case "title":
            return tasks.toSorted((a, b) => 
                a.title.localeCompare(b.title) * multiplier
            );
        
        case "createdAt":
            return tasks.toSorted((a, b) => 
                (Date.parse(a.createdAt) - Date.parse(b.createdAt)) * multiplier
            )
    }
    
}

export function getTaskStatistics(
    tasks: Task[]
): TaskStatistics {
   
    const initialStats: TaskStatistics = {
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
    };

    const statistics = tasks.reduce((acc, task) => {

        acc.total += 1;
        acc.byStatus[task.status] += 1;
        acc.byPriority[task.priority] += 1;

        return acc;
    }, initialStats)

    statistics.completionRate = statistics.total === 0
        ? 0
        : (statistics.byStatus.done / statistics.total) * 100;

    return statistics;
}