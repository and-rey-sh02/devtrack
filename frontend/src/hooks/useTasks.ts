import { useState, useEffect } from "react";
import { type Task, type CreateTaskInput, type UpdateTaskInput } from "../types/task";
import { createTask, deleteTask, updateTask } from "../services/taskService"
import { loadTasks, saveTasks } from '../services/storageService'
import { tasks as initialTasks } from "../data/mockTasks";

export function useTasks() {

    const [tasks, setTasks] = useState<Task[]>(() => loadTasks() ?? initialTasks);

    useEffect(() => {
        saveTasks(tasks)
    }, [tasks]);

    function addTask(data: CreateTaskInput) {
        const newTask = createTask(data);

         setTasks((prevTasks) => [...prevTasks, newTask]);
    }

    function removeTask(id: string) {
        setTasks((prevTasks) => deleteTask(prevTasks, id));
    }

    function editTask(id: string, updates: UpdateTaskInput) {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? updateTask(task, updates) : task,
            ),
        );
    }

    return {tasks, addTask, removeTask, editTask};
}