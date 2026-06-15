import { http, HttpResponse, delay } from 'msw';
import { taskFormSchema, type Task } from '@/entities/task';
import { dbApi } from './db';

const LATENCY = 250; // ms — makes loading states visible in the demo

export const handlers = [
  http.get('/api/tasks', async () => {
    await delay(LATENCY);
    return HttpResponse.json(dbApi.listTasks());
  }),

  http.get('/api/tasks/:id', async ({ params }) => {
    const task = dbApi.getTask(params.id as string);
    if (!task) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(task);
  }),

  http.post('/api/tasks', async ({ request }) => {
    await delay(LATENCY);
    const body = await request.json();
    const parsed = taskFormSchema.safeParse(body);
    if (!parsed.success) {
      return HttpResponse.json(
        { message: 'Некорректные данные задачи' },
        { status: 422 },
      );
    }
    const task: Task = {
      ...parsed.data,
      id: crypto.randomUUID(),
      order: dbApi.nextOrder(),
      createdAt: new Date().toISOString(),
    };
    return HttpResponse.json(dbApi.addTask(task), { status: 201 });
  }),

  http.patch('/api/tasks/:id', async ({ params, request }) => {
    await delay(LATENCY);
    const patch = (await request.json()) as Partial<Task>;
    const updated = dbApi.patchTask(params.id as string, patch);
    if (!updated) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(updated);
  }),

  http.delete('/api/tasks/:id', async ({ params }) => {
    await delay(LATENCY);
    dbApi.deleteTask(params.id as string);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/users', async () => {
    await delay(LATENCY);
    return HttpResponse.json(dbApi.listUsers());
  }),
];
