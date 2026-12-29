import { useDraggable } from "@dnd-kit/core";
import type { Task } from "../types/task";
import type { CSSProperties } from "react";
import TaskCard from "./TaskCard";

interface DraggableTaskCardProps {
  task: Task;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string) => void;
}

function DraggableTaskCard({
  task,
  onDeleteTask,
  onEditTask,
}: DraggableTaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
    });

  const style: CSSProperties = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.7 : 1,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative draggable"
      data-dragging={isDragging}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Drag ${task.title}`}
        className="absolute right-1 top-1 size-10 cursor-grab touch-none rounded-lg p-1 text-slate-500 hover:bg-indigo-50 hover:text-indigo-700 active:cursor-grabbing"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="9" cy="5" r="2" />
          <circle cx="9" cy="12" r="2" />
          <circle cx="9" cy="19" r="2" />
          <circle cx="15" cy="5" r="2" />
          <circle cx="15" cy="12" r="2" />
          <circle cx="15" cy="19" r="2" />
        </svg>
      </button>

      <TaskCard
        task={task}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
      />
    </div>
  );
}

export default DraggableTaskCard;
