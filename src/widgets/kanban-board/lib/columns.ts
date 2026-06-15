import { TASK_STATUSES, STATUS_LABEL, type Task, type TaskStatus } from '@/entities/task';

export interface BoardColumn {
  status: TaskStatus;
  title: string;
  tasks: Task[];
}

/** Group tasks into ordered Kanban columns by status. */
export function buildColumns(tasks: Task[]): BoardColumn[] {
  return TASK_STATUSES.map((status) => ({
    status,
    title: STATUS_LABEL[status],
    tasks: tasks
      .filter((t) => t.status === status)
      .sort((a, b) => a.order - b.order),
  }));
}

/**
 * Compute a fractional `order` so the moved task lands at `index` within the
 * target column without having to reindex (and persist) every sibling.
 */
export function orderForIndex(columnTasks: Task[], index: number): number {
  const prev = columnTasks[index - 1];
  const next = columnTasks[index];
  if (!prev && !next) return 0;
  if (!prev) return next.order - 1;
  if (!next) return prev.order + 1;
  return (prev.order + next.order) / 2;
}
