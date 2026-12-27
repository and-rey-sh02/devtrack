export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
    id: string,
    title: string,
    description?: string, 
    status: TaskStatus,
    priority: TaskPriority,
    createdAt: string,
    updatedAt: string
}

export type CreateTaskInput = 
    Pick<Task, "title" | "description"> &
    Partial<Pick<Task, "priority">>

export type UpdateTaskInput = 
    Partial<Pick<Task, "title" | "description" | "status" | "priority">>

export type TaskFilters = Partial<Pick<Task, "status" | "priority">>;

export type TaskSortBy = "createdAt" | "priority" | "title";
export type SortDirection = "asc" | "desc";

export interface TaskSortOptions {
    sortBy: TaskSortBy,
    direction: SortDirection
}

export interface TaskStatistics {
    total: number,
    byStatus: Record<TaskStatus, number>,
    byPriority: Record<TaskPriority, number>,
    completionRate: number
}

export type ViewMode = "list" | "board";