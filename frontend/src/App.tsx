import { useState } from "react";
import {
  searchTasks,
  filterTasks,
  sortTasks,
  getTaskStatistics
} from "./services/taskService";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Dashboard from "./components/Dashboard";
import {
  type UpdateTaskInput,
  type TaskFilters,
  type TaskStatus,
  type TaskPriority,
  type TaskSortOptions,
  type TaskSortBy,
  type SortDirection,
} from "./types/task";

import { useTasks } from './hooks/useTasks'

function App() {
  const {tasks, addTask, removeTask, editTask} = useTasks();
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<TaskFilters>({});
  const [sortOptions, setSortOptions] = useState<TaskSortOptions>({
    sortBy: "createdAt",
    direction: "desc",
  });

  const editingTask = tasks.find((task) => task.id === editingTaskId);
  const visibleTasks = sortTasks(
    filterTasks(searchTasks(tasks, searchQuery), filters),
    sortOptions,
  );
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
    editTask(id, updates)

    setEditingTaskId(null);
  }

  function handleStatusFilter(status: TaskStatus | undefined) {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }

  function handlePriorityFilter(priority: TaskPriority | undefined) {
    setFilters((prev) => ({
      ...prev,
      priority,
    }));
  }

  function handleSortBy(sortBy: TaskSortBy) {
    setSortOptions((prev) => ({
      ...prev,
      sortBy,
    }));
  }

  function handleSortDirection(direction: SortDirection) {
    setSortOptions((prev) => ({
      ...prev,
      direction,
    }));
  }

  function handleResetFilters() {
    setSearchQuery("");
    setFilters({});
    setSortOptions({ sortBy: "createdAt", direction: "desc" });
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="shell flex h-16 items-center gap-4">
          <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5l7 7-7 7M13 19h8" /></svg>
          </span>
          <span className="-ml-2 text-xl font-bold tracking-tight">DevTrack</span>
          <span className="border-l border-slate-200 pl-4 text-sm text-slate-600">Workspace</span>
        </div>
      </header>
      <main className="shell py-7">
        <h1 className="mb-5 text-3xl font-semibold tracking-tight">Task dashboard</h1>
        <Dashboard statistics={statistics} />
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-5 lg:max-h-[calc(100dvh-2.5rem)] lg:overflow-auto">
            <TaskForm
              onCreateTask={addTask}
              onUpdateTask={handleUpdateTask}
              onCancel={handleCancelEdit}
              task={editingTask}
              key={editingTaskId ?? "create"}
            />
          </aside>
          <section className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight">Tasks</h2>
              <div className="relative w-full sm:w-64">
                <span className="absolute left-3 top-3 text-slate-500"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6" /></svg></span>
                <input
                  type="search" aria-label="Search tasks"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-full pl-10"
                />
            </div>
            </div>
            <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
              <select
                value={filters.status ?? ""}
                onChange={(event) =>
                  handleStatusFilter(
                    (event.target.value || undefined) as TaskStatus | undefined,
                  )
                }
                aria-label="Filter by status"
              >
                <option value="">All statuses</option>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <select
                value={filters.priority ?? ""}
                onChange={(event) =>
                  handlePriorityFilter(
                    (event.target.value || undefined) as TaskPriority | undefined,
                  )
                }
                aria-label="Filter by priority"
              >
                <option value="">All priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                value={sortOptions.sortBy}
                onChange={(event) => handleSortBy(event.target.value as TaskSortBy)}
                aria-label="Sort by"
              >
                <option value="createdAt">Date created</option>
                <option value="priority">Priority</option>
                <option value="title">Title</option>
              </select>

              <select
                value={sortOptions.direction}
                onChange={(event) =>
                  handleSortDirection(event.target.value as SortDirection)
                }
                aria-label="Sort direction"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>

            </div>
            <div className="my-2 flex items-center justify-between text-sm text-slate-600">
              <p role="status">Showing {visibleTasks.length} of {tasks.length} tasks</p>
              <button type="button" onClick={handleResetFilters} className="text-indigo-700 hover:bg-indigo-50">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" /></svg>
                Reset filters
              </button>
            </div>
            {!visibleTasks.length && (
              <div className="panel grid justify-items-center gap-2 px-4 py-12 text-center">
                <span className="rounded-full bg-indigo-50 p-4 text-indigo-700"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14l4-10h10l4 10v6H3zM3 14h6l1 2h4l1-2h6" /></svg></span>
                <h3 className="font-semibold">{tasks.length ? "No matching tasks" : "No tasks yet"}</h3>
                <p className="text-sm text-slate-600">
                  {tasks.length ? "Try another search or reset the filters." : "Create your first task to get started."}
                </p>
              </div>
            )}
            <TaskList
              tasks={visibleTasks}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
            />
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
