import { type Task, type ViewMode } from "../types/task";

const VIEW_MODE_KEY = "devtrack_view_mode";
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

export function saveViewMode(viewMode: ViewMode): void {
  try {
    localStorage.setItem(VIEW_MODE_KEY, viewMode);
  } catch (error) {
    console.error("Failed to save view mode", error);
  }
}

export function loadViewMode(): ViewMode {
  try {
    const value = localStorage.getItem(VIEW_MODE_KEY);

    return value === "board" ? "board" : "list";
  } catch (error) {
    console.error("Failed to load view mode", error);
    return "list";
  }
}