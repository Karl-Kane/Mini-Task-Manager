import { api } from '@/shared/api';
import type { Task, TaskFormValues } from '../model/types';

export const taskApi = {
  async getAll(): Promise<Task[]> {
    const { data } = await api.get<Task[]>('/tasks');
    return data;
  },

  async getById(id: string): Promise<Task> {
    const { data } = await api.get<Task>(`/tasks/${id}`);
    return data;
  },

  async create(values: TaskFormValues): Promise<Task> {
    const { data } = await api.post<Task>('/tasks', values);
    return data;
  },

  async update(id: string, patch: Partial<Task>): Promise<Task> {
    const { data } = await api.patch<Task>(`/tasks/${id}`, patch);
    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },
};
