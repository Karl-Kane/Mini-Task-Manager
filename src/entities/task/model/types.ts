import { z } from 'zod';

export const TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'done'] as const;
export const TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

/**
 * Zod schema is the single source of truth: the runtime validation for forms
 * and API payloads, and the `Task` TypeScript type via `z.infer`.
 */
export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Введите название').max(120, 'Не больше 120 символов'),
  description: z.string().max(2000, 'Не больше 2000 символов'),
  status: z.enum(TASK_STATUSES),
  priority: z.enum(TASK_PRIORITIES),
  assigneeId: z.string().nullable(),
  tags: z.array(z.string()),
  dueDate: z.string().nullable(), // ISO date string
  order: z.number(),
  createdAt: z.string(),
});

export type Task = z.infer<typeof taskSchema>;

/** Payload for creating/editing a task — server-managed fields are omitted. */
export const taskFormSchema = taskSchema.pick({
  title: true,
  description: true,
  status: true,
  priority: true,
  assigneeId: true,
  tags: true,
  dueDate: true,
});

export type TaskFormValues = z.infer<typeof taskFormSchema>;
