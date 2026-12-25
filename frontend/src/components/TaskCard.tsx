import { type Task, type TaskStatus, type TaskPriority } from "../types/task";

interface TaskCardProps {
    task: Task,
    onDeleteTask: (id: string) => void,
    onEditTask: (id: string) => void
}

const statusStyles: Record<TaskStatus, string> = {
    todo: "bg-gray-50 text-gray-700",
    in_progress: "bg-blue-50 text-blue-700",
    done: "bg-green-50 text-green-700"
}

const priorityStyles: Record<TaskPriority, string> = {
    low: "bg-sky-50 text-sky-800",
    medium: "bg-amber-50 text-amber-700",
    high: "bg-red-50 text-red-700"
}

function TaskCard({ task, onDeleteTask, onEditTask }: TaskCardProps) {
    return(
        <div className="panel task grid items-center gap-3 p-4 sm:grid-cols-[1fr_auto]">
            <div className="min-w-0 [overflow-wrap:anywhere]">
                <h3 className="font-semibold">{task.title}</h3>
                {task.description && <p className="mt-1 text-sm text-slate-600">{task.description}</p>}
                <div className="mt-2 flex flex-wrap gap-2 capitalize">
                <span className={`px-2 py-1 rounded-md text-xs font-medium w-fit ${statusStyles[task.status]}`}>{{todo: "To Do", in_progress: "In Progress", done: "Done"}[task.status]}</span>
                <span className={`px-2 py-1 rounded-md text-xs font-medium w-fit ${priorityStyles[task.priority]}`}>{task.priority}</span>
                </div>
            </div>
            <div className="flex gap-1">
                <button
                    type="button"
                    className="text-slate-700 hover:bg-slate-100"
                    aria-label={`Edit ${task.title}`}
                    onClick={() => onEditTask(task.id)}
               >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16l12-12 4 4-12 12H4zM13 7l4 4" /></svg>
                    Edit
                </button>

                <button
                    type="button"
                    className="text-red-700 hover:bg-red-50"
                    aria-label={`Delete ${task.title}`}
                    onClick={() => onDeleteTask(task.id)}
                >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" /></svg>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;