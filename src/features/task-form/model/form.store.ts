import { create } from 'zustand';
import type { Task } from '@/entities/task';

interface TaskFormState {
  open: boolean;
  /** Task being edited, or null when creating a new one. */
  editing: Task | null;
  openCreate: () => void;
  openEdit: (task: Task) => void;
  close: () => void;
}

export const useTaskFormStore = create<TaskFormState>((set) => ({
  open: false,
  editing: null,
  openCreate: () => set({ open: true, editing: null }),
  openEdit: (task) => set({ open: true, editing: task }),
  close: () => set({ open: false, editing: null }),
}));
