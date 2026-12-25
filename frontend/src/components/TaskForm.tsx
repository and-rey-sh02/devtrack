import { useState, type SubmitEvent } from 'react';
import { type TaskPriority, type CreateTaskInput,  type UpdateTaskInput, type Task, type TaskStatus } from "../types/task";

interface TaskFormProps {
    onCreateTask: (data: CreateTaskInput) => void,
    task?: Task,
    onUpdateTask: (id: string, updates: UpdateTaskInput) => void,
    onCancel: () => void
}

function TaskForm( { onCreateTask, task, onUpdateTask, onCancel }: TaskFormProps ) {
    const [title, setTitle] = useState(task?.title ?? "");
    const [description, setDescription] = useState(task?.description ?? "");
    const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? "medium");
    const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo")
    const [error, setError] = useState("");

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {

        event.preventDefault();

        if(title.trim() === "") {
            setError("Title is required");
            return;
        }

        setError("");

        const data = {
            title,
            description,
            priority
        };

        if(task) {
            onUpdateTask(task.id, { ...data, status})
        } else {
            onCreateTask(data);
            setTitle("");
            setDescription("");
            setPriority("medium");
        }
    }

    return (
         <form 
         onSubmit={handleSubmit}
         className="flex flex-col gap-4 panel p-5">

            <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <span className="text-indigo-600"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16l12-12 4 4-12 12H4zM13 7l4 4" /></svg></span>
                {task ? "Edit Task" : "New Task"}
            </h2>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="title"
                    className="text-sm font-medium text-gray-700"
                >
                    Title *
                </label>

                <input
                    id="title"
                    aria-invalid={!!error}
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                    className="w-full"
                />
                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="description"
                    className="text-sm font-medium text-gray-700"
                >
                    Description
                </label>

                <textarea
                    id="description"
                    placeholder="Enter task description"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    rows={3}
                    className="w-full resize-y"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="priority"
                    className="text-sm font-medium text-gray-700"
                >
                    Priority
                </label>

                <select
                    id="priority"
                    value={priority}
                    onChange={event =>
                        setPriority(event.target.value as TaskPriority)
                    }
                    className="w-full"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            {task && (
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="status"
                        className="text-sm font-medium text-gray-700"
                    >
                        Status
                    </label>

                    <select
                        id="status"
                        value={status}
                        onChange={event =>
                            setStatus(event.target.value as TaskStatus)
                        }
                        className="w-full"
                    >
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            )}

           <div className="flex gap-3">
                {task && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 border border-gray-300 text-gray-700 font-medium px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                )}

                <button
                    type="submit"
                    className="flex-1 bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg cursor-pointer hover:bg-indigo-700"
                >
                    {task ? "Save Changes" : "Create Task"}
                </button>
            </div>

        </form>
    )
}

export default TaskForm; 