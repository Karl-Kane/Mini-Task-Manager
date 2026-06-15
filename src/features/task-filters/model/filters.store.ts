import { create } from 'zustand';
import { useMemo } from 'react';
import {
  useTaskStore,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from '@/entities/task';

interface FiltersState {
  search: string;
  statuses: TaskStatus[];
  priorities: TaskPriority[];
  assigneeId: string | null;
  setSearch: (v: string) => void;
  setStatuses: (v: TaskStatus[]) => void;
  setPriorities: (v: TaskPriority[]) => void;
  setAssignee: (v: string | null) => void;
  reset: () => void;
}

const initial = {
  search: '',
  statuses: [] as TaskStatus[],
  priorities: [] as TaskPriority[],
  assigneeId: null as string | null,
};

export const useFiltersStore = create<FiltersState>((set) => ({
  ...initial,
  setSearch: (search) => set({ search }),
  setStatuses: (statuses) => set({ statuses }),
  setPriorities: (priorities) => set({ priorities }),
  setAssignee: (assigneeId) => set({ assigneeId }),
  reset: () => set(initial),
}));

/** Pure predicate — reused in components and unit tests. */
export function matchesFilters(
  task: Task,
  f: Pick<FiltersState, 'search' | 'statuses' | 'priorities' | 'assigneeId'>,
): boolean {
  if (f.search && !task.title.toLowerCase().includes(f.search.toLowerCase())) {
    return false;
  }
  if (f.statuses.length && !f.statuses.includes(task.status)) return false;
  if (f.priorities.length && !f.priorities.includes(task.priority)) return false;
  if (f.assigneeId && task.assigneeId !== f.assigneeId) return false;
  return true;
}

/** Tasks from the store with the active filters applied. */
export function useFilteredTasks(): Task[] {
  const tasks = useTaskStore((s) => s.tasks);
  const search = useFiltersStore((s) => s.search);
  const statuses = useFiltersStore((s) => s.statuses);
  const priorities = useFiltersStore((s) => s.priorities);
  const assigneeId = useFiltersStore((s) => s.assigneeId);

  return useMemo(
    () =>
      tasks.filter((t) => matchesFilters(t, { search, statuses, priorities, assigneeId })),
    [tasks, search, statuses, priorities, assigneeId],
  );
}
