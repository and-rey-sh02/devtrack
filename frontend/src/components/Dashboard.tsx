import { type TaskStatistics } from "../types/task";

interface DashboardProps {
  statistics: TaskStatistics;
}

function Dashboard({ statistics }: DashboardProps) {
  const { total, byStatus, byPriority, completionRate } = statistics;

  return (
    <section
      aria-label="Overview"
      className="grid grid-cols-2 gap-3 md:grid-cols-4"
    >
      <div className="panel flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="rounded-lg bg-indigo-50 p-1 text-indigo-700 sm:p-2">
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
            <path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" />
          </svg>
        </span>
        <p className="text-sm font-medium text-slate-600">Total tasks</p>
        <p className="ml-auto text-2xl font-semibold tracking-tight">{total}</p>
      </div>
      <div className="panel flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="rounded-lg bg-slate-50 p-1 text-slate-700 sm:p-2">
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
            <path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0" />
          </svg>
        </span>
        <p className="text-sm font-medium text-slate-600">To Do</p>
        <p className="ml-auto text-2xl font-semibold tracking-tight">
          {byStatus.todo}
        </p>
      </div>
      <div className="panel flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="rounded-lg bg-amber-50 p-1 text-amber-700 sm:p-2">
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
            <path d="M12 3a9 9 0 1 1-9 9M12 7v5l3 2M4 8l.5-1M7 4.5L8 4" />
          </svg>
        </span>
        <p className="text-sm font-medium text-slate-600">In Progress</p>
        <p className="ml-auto text-2xl font-semibold tracking-tight">
          {byStatus.in_progress}
        </p>
      </div>
      <div className="panel flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="rounded-lg bg-emerald-50 p-1 text-emerald-700 sm:p-2">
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
            <path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6" />
          </svg>
        </span>
        <p className="text-sm font-medium text-slate-600">Completed</p>
        <p className="ml-auto text-2xl font-semibold tracking-tight">
          {byStatus.done}
        </p>
      </div>
      <div className="panel col-span-full grid items-center gap-4 p-4 md:grid-cols-2">
        <div className="md:pr-4">
          <div className="mb-2 flex flex-wrap items-center gap-x-2 text-sm">
            <h2 className="font-semibold">Completion</h2>
            <span className="text-slate-600">
              {byStatus.done} of {total}
            </span>
            <span className="ml-auto font-semibold text-indigo-700">
              {completionRate.toFixed(1)}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Tasks completed"
            aria-valuenow={completionRate}
            className="h-2 overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-indigo-600 motion-safe:transition-[width] motion-safe:duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-slate-200 text-sm md:border-l md:pl-6">
          <h2 className="font-semibold max-sm:w-full">Priority</h2>
          <span className="metric text-sky-800">
            Low <strong>{byPriority.low}</strong>
          </span>
          <span className="metric text-amber-800">
            Medium <strong>{byPriority.medium}</strong>
          </span>
          <span className="metric text-rose-700">
            High <strong>{byPriority.high}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
