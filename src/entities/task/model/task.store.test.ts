import { beforeEach, describe, expect, it } from 'vitest';
import { resetDb } from '@/app/mocks/db';
import { useTaskStore } from './task.store';

// Exercises the full data path: Zustand action -> Axios -> MSW handler -> mock DB.
beforeEach(() => {
  resetDb();
  useTaskStore.setState({ tasks: [], status: 'idle', error: null });
});

describe('task store (integration with MSW)', () => {
  it('fetchTasks loads seeded tasks and marks success', async () => {
    await useTaskStore.getState().fetchTasks();
    const state = useTaskStore.getState();
    expect(state.status).toBe('success');
    expect(state.tasks.length).toBe(800);
  });

  it('createTask appends a new task', async () => {
    await useTaskStore.getState().fetchTasks();
    const before = useTaskStore.getState().tasks.length;

    await useTaskStore.getState().createTask({
      title: 'Новая задача',
      description: '',
      status: 'todo',
      priority: 'low',
      assigneeId: null,
      tags: [],
      dueDate: null,
    });

    const tasks = useTaskStore.getState().tasks;
    expect(tasks.length).toBe(before + 1);
    expect(tasks.at(-1)?.title).toBe('Новая задача');
  });
});
