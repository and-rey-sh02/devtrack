import { type Task } from "../types/task";

const STORAGE_KEY = 'devtrack_tasks';

export function saveTasks(tasks: Task[]): void {
    try {
        const tasksData = JSON.stringify(tasks);
        localStorage.setItem(STORAGE_KEY, tasksData);
    } catch(error) {
        console.error("Failed to save tasks", error);
    }
}

export function loadTasks(): Task[] | null {
    try {

        const data = localStorage.getItem(STORAGE_KEY);

        if(data === null) {
            return null;
        }

        const parsedData: unknown = JSON.parse(data);

        if(Array.isArray(parsedData)) {
            return parsedData;
        }

        return null; 
    } catch(error) {
        console.error("Failed to load tasks", error);
        return null;
    }
}