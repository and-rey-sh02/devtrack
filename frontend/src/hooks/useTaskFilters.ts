import { useState } from "react";
import {
  type Task,
  type TaskFilters,
  type TaskSortOptions,
  type TaskStatus,
  type TaskPriority,
  type TaskSortBy,
  type SortDirection,
} from "../types/task";
import { searchTasks, filterTasks, sortTasks } from "../services/taskService";

export function useTaskFilters(tasks: Task[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<TaskFilters>({});
  const [sortOptions, setSortOptions] = useState<TaskSortOptions>({
    sortBy: "createdAt",
    direction: "desc",
  });

  const visibleTasks = sortTasks(
    filterTasks(searchTasks(tasks, searchQuery), filters),
    sortOptions,
  );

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

  return {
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
  };
}
