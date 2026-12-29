import { useState, useEffect } from "react";
import { getTaskStatistics } from "./services/taskService";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Dashboard from "./components/Dashboard";
import TaskToolbar from "./components/TaskToolbar";
import KanbanBoard from "./components/KanbanBoard";
import {
  type UpdateTaskInput,
  type ViewMode,
  type TaskStatus,
} from "./types/task";
import { loadViewMode, saveViewMode } from "./services/storageService";
import { useTasks } from "./hooks/useTasks";
import { useTaskFilters } from "./hooks/useTaskFilters";

function App() {
  const { tasks, addTask, removeTask, editTask } = useTasks();
  const {
    searchQuery,
    setSearchQuery,
    filters,
    sortOptions,
    visibleTasks,
    handleStatusFilter,
    handlePriorityFilter,
    handleSortBy,
    handleSortDirection,
    handleResetFilters,
  } = useTaskFilters(tasks);

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(loadViewMode);

  useEffect(() => {
    saveViewMode(viewMode);
  }, [viewMode]);

  const editingTask = tasks.find((task) => task.id === editingTaskId);
  const statistics = getTaskStatistics(tasks);

  function handleDeleteTask(id: string) {
    if (id === editingTaskId) {
      setEditingTaskId(null);
    }
    removeTask(id);
  }

  function handleEditTask(id: string) {
    setEditingTaskId(id);
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
  }

  function handleUpdateTask(id: string, updates: UpdateTaskInput) {
    editTask(id, updates);
    setEditingTaskId(null);
  }

  function handleTaskStatusChange(id: string, status: TaskStatus) {
    editTask(id, { status });
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="shell flex min-h-17 flex-wrap items-center gap-3 py-2">
          <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 5l7 7-7 7M13 19h8" />
            </svg>
          </span>
          <span className="-ml-2 text-xl font-bold tracking-tight">
            DevTrack
          </span>
          <span className="hidden sm:block border-l border-slate-200 pl-4 text-sm text-slate-600">
            Workspace
          </span>
          <div
            role="group"
            aria-label="Task view"
            className="ml-auto flex rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className="view-tab"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1" />
              </svg>
              List
            </button>

            <button
              type="button"
              aria-pressed={viewMode === "board"}
              onClick={() => setViewMode("board")}
              className="view-tab"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M4 4v16M12 4v9M20 4v13" />
              </svg>
              Board
            </button>
          </div>
        </div>
      </header>
      <main className="shell py-6">
        <h1 className="mb-5 text-2xl font-semibold tracking-tight">
          Workspace overview
        </h1>
        <Dashboard statistics={statistics} />
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-5 lg:max-h-[calc(100dvh-2.5rem)] lg:overflow-auto rounded-2xl">
            <TaskForm
              onCreateTask={addTask}
              onUpdateTask={handleUpdateTask}
              onCancel={handleCancelEdit}
              task={editingTask}
              key={editingTaskId ?? "create"}
            />
          </aside>
          <section className="min-w-0">
            <TaskToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filters={filters}
              sortOptions={sortOptions}
              onStatusChange={handleStatusFilter}
              onPriorityChange={handlePriorityFilter}
              onSortByChange={handleSortBy}
              onSortDirectionChange={handleSortDirection}
              onResetFilters={handleResetFilters}
              visibleCount={visibleTasks.length}
              totalCount={tasks.length}
            />
            {!visibleTasks.length && (
              <div className="panel grid justify-items-center gap-2 px-4 py-12 text-center">
                <span className="rounded-full bg-indigo-50 p-4 text-indigo-700">
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 14l4-10h10l4 10v6H3zM3 14h6l1 2h4l1-2h6" />
                  </svg>
                </span>
                <h3 className="font-semibold">
                  {tasks.length ? "No matching tasks" : "No tasks yet"}
                </h3>
                <p className="text-sm text-slate-600">
                  {tasks.length
                    ? "Try another search or reset the filters."
                    : "Create your first task to get started."}
                </p>
              </div>
            )}
            {viewMode === "list" ? (
              <TaskList
                tasks={visibleTasks}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            ) : (
              <KanbanBoard
                tasks={visibleTasks}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
                onStatusChange={handleTaskStatusChange}
              />
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
