import { create } from 'zustand';
import type { ApiError } from '@/shared/api';
import { taskApi } from '../api/taskApi';
import type { Task, TaskFormValues, TaskStatus } from './types';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface TaskState {
  tasks: Task[];
  status: LoadStatus;
  error: string | null;

  fetchTasks: () => Promise<void>;
  createTask: (values: TaskFormValues) => Promise<void>;
  updateTask: (id: string, patch: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  /** Optimistic move between columns / reordering, with rollback on failure. */
  moveTask: (id: string, status: TaskStatus, order: number) => Promise<void>;
}

const errMessage = (e: unknown) => (e as ApiError)?.message ?? 'Ошибка';

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  status: 'idle',
  error: null,

  fetchTasks: async () => {
    set({ status: 'loading', error: null });
    try {
      const tasks = await taskApi.getAll();
      set({ tasks, status: 'success' });
    } catch (e) {
      set({ status: 'error', error: errMessage(e) });
    }
  },

  createTask: async (values) => {
    const task = await taskApi.create(values);
    set((s) => ({ tasks: [...s.tasks, task] }));
  },

  updateTask: async (id, patch) => {
    const updated = await taskApi.update(id, patch);
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? updated : t)) }));
  },

  deleteTask: async (id) => {
    const prev = get().tasks;
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })); // optimistic
    try {
      await taskApi.remove(id);
    } catch (e) {
      set({ tasks: prev, error: errMessage(e) }); // rollback
    }
  },

  moveTask: async (id, status, order) => {
    const prev = get().tasks;
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, status, order } : t)),
    }));
    try {
      await taskApi.update(id, { status, order });
    } catch (e) {
      set({ tasks: prev, error: errMessage(e) }); // rollback
    }
  },
}));
