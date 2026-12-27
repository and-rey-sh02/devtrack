import type { Task, TaskStatus } from "../types/task";
import KanbanColumn from "./KanbanColumn";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";

interface KanbanBoardProps {
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

function KanbanBoard({
  tasks,
  onDeleteTask,
  onEditTask,
  onStatusChange,
}: KanbanBoardProps) {
  const groupedTasks = tasks.reduce<Record<TaskStatus, Task[]>>(
    (acc, task) => {
      acc[task.status].push(task);
      return acc;
    },
    {
      todo: [],
      in_progress: [],
      done: [],
    },
  );

  const columns: { status: TaskStatus; title: string }[] = [
    { status: "todo", title: "To Do" },
    { status: "in_progress", title: "In Progress" },
    { status: "done", title: "Done" },
  ];

  function isTaskStatus(value: unknown): value is TaskStatus {
    return value === "todo" || value === "in_progress" || value === "done";
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) {
      return;
    }

    const activeId = active.id;
    const newStatus = over.id;

    if (isTaskStatus(newStatus)) {
      onStatusChange(String(activeId), newStatus);
    } else {
      return;
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {columns.map((column) => (
          <KanbanColumn
            key={column.status}
            status={column.status}
            title={column.title}
            tasks={groupedTasks[column.status]}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>
    </DndContext>
  );
}

export default KanbanBoard;
