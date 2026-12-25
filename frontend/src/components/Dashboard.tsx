import { type TaskStatistics } from "../types/task";

interface DashboardProps {
  statistics: TaskStatistics;
}

function Dashboard({ statistics }: DashboardProps) {
  const { total, byStatus, byPriority, completionRate } = statistics;

  return (
    <section aria-label="Overview" className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <div className="panel relative p-4 sm:p-5">
        <span className="float-right rounded-lg bg-indigo-50 p-1 text-indigo-700 sm:p-2"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" /></svg></span>
        <p className="text-sm font-medium text-slate-600">Total tasks</p>
        <p className="mt-2 text-3xl font-semibold">{total}</p>
      </div>
      <div className="panel relative p-4 sm:p-5">
        <span className="float-right rounded-lg bg-slate-50 p-1 text-slate-700 sm:p-2"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0" /></svg></span>
        <p className="text-sm font-medium text-slate-600">To Do</p>
        <p className="mt-2 text-3xl font-semibold">{byStatus.todo}</p>
      </div>
      <div className="panel relative p-4 sm:p-5">
        <span className="float-right rounded-lg bg-amber-50 p-1 text-amber-700 sm:p-2"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 1-9 9M12 7v5l3 2M4 8l.5-1M7 4.5L8 4" /></svg></span>
        <p className="text-sm font-medium text-slate-600">In Progress</p>
        <p className="mt-2 text-3xl font-semibold">{byStatus.in_progress}</p>
      </div>
      <div className="panel relative p-4 sm:p-5">
        <span className="float-right rounded-lg bg-emerald-50 p-1 text-emerald-700 sm:p-2"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6" /></svg></span>
        <p className="text-sm font-medium text-slate-600">Completed</p>
        <p className="mt-2 text-3xl font-semibold">{byStatus.done}</p>
      </div>
      <div className="panel col-span-2 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Completion rate</h3>

          <span className="font-bold text-indigo-700">
            {completionRate.toFixed(1)}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-indigo-600 motion-safe:transition-all"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <p className="mt-2 text-sm text-slate-600">
          {byStatus.done} of {total} tasks completed
        </p>
      </div>

      <div className="panel col-span-2 p-4 sm:p-5">
        <h3 className="mb-2 font-semibold">Tasks by priority</h3>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-sky-50 p-1">
            <p className="text-sm text-sky-800">Low</p>
            <p className="text-lg font-semibold text-sky-800">
              {byPriority.low}
            </p>
          </div>

          <div className="rounded-lg bg-amber-50 p-1">
            <p className="text-sm text-amber-700">Medium</p>
            <p className="text-lg font-semibold text-amber-700">
              {byPriority.medium}
            </p>
          </div>

          <div className="rounded-lg bg-red-50 p-1">
            <p className="text-sm text-red-700">High</p>
            <p className="text-lg font-semibold text-red-700">{byPriority.high}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
