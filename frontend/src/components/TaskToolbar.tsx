import type {
  TaskFilters,
  TaskSortOptions,
  TaskStatus,
  TaskPriority,
  TaskSortBy,
  SortDirection,
} from "../types/task";

interface TaskToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;

  filters: TaskFilters;
  sortOptions: TaskSortOptions;

  onStatusChange: (status: TaskStatus | undefined) => void;
  onPriorityChange: (priority: TaskPriority | undefined) => void;

  onSortByChange: (sortBy: TaskSortBy) => void;
  onSortDirectionChange: (direction: SortDirection) => void;

  onResetFilters: () => void;

  visibleCount: number;
  totalCount: number;
}

function TaskToolbar({
  searchQuery,
  onSearchChange,
  filters,
  sortOptions,
  onStatusChange,
  onPriorityChange,
  onSortByChange,
  onSortDirectionChange,
  onResetFilters,
  visibleCount,
  totalCount,
}: TaskToolbarProps) {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Tasks</h2>

        <div className="relative w-full sm:w-72">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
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
              <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6" />
            </svg>
          </span>

          <input
            type="search"
            aria-label="Search tasks"
            placeholder="Search tasks…"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        <select
          value={filters.status ?? ""}
          onChange={(event) =>
            onStatusChange(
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
            onPriorityChange(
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
          onChange={(event) => onSortByChange(event.target.value as TaskSortBy)}
          aria-label="Sort by"
        >
          <option value="createdAt">Date created</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>

        <select
          value={sortOptions.direction}
          onChange={(event) =>
            onSortDirectionChange(event.target.value as SortDirection)
          }
          aria-label="Sort direction"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <div className="my-2 flex flex-wrap items-center justify-between text-sm text-slate-600">
        <p role="status">
          Showing {visibleCount} of {totalCount} tasks
        </p>

        <button
          type="button"
          onClick={onResetFilters}
          className="-mr-2 px-2 text-indigo-700 hover:bg-indigo-50"
        >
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
            <path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" />
          </svg>
          Reset filters
        </button>
      </div>
    </>
  );
}

export default TaskToolbar;
