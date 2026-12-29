import type { Task, TaskStatus } from "../types/task";
import DraggableTaskCard from "./DraggableTaskCard";
import { useDroppable } from "@dnd-kit/core";

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string) => void;
}

function KanbanColumn({
  status,
  title,
  tasks,
  onDeleteTask,
  onEditTask,
}: KanbanColumnProps) {
  const statusColors: Record<TaskStatus, string> = {
    todo: "bg-slate-400",
    in_progress: "bg-amber-500",
    done: "bg-emerald-500",
  };

  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <section
      ref={setNodeRef}
      className={`min-w-0 rounded-2xl border p-2.5 md:min-h-72 motion-safe:transition-colors ${
        isOver
          ? "border-indigo-400 bg-indigo-50 ring-2 ring-indigo-300"
          : "border-slate-200 bg-slate-100"
      }`}
    >
      <div className="mb-3 mt-1 flex px-1 text-sm items-center gap-2">
        <span className={`size-2.5 rounded-full ${statusColors[status]}`} />

        <h3 className="font-semibold">{title}</h3>

        <span className="ml-auto rounded-full bg-white px-2 py-1 text-xs">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <DraggableTaskCard
            key={task.id}
            task={task}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>

      {!tasks.length && (
        <p className="rounded-xl border border-dashed border-slate-300 px-2 py-7 text-center text-sm text-slate-600">
          {isOver ? "Release to move here" : "No visible tasks"}
        </p>
      )}
    </section>
  );
}

export default KanbanColumn;
