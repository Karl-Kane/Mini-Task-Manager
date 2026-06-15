import { faker } from '@faker-js/faker';
import {
  TASK_STATUSES,
  TASK_PRIORITIES,
  type Task,
} from '@/entities/task';
import type { User } from '@/entities/user';

const STORAGE_KEY = 'mtm.db.v1';
const TASK_COUNT = 800; // enough rows to make virtualization meaningful

interface DbShape {
  tasks: Task[];
  users: User[];
}

const TAG_POOL = [
  'frontend',
  'backend',
  'bug',
  'feature',
  'design',
  'urgent',
  'tech-debt',
  'docs',
];

function seed(): DbShape {
  faker.seed(123); // reproducible dataset

  const users: User[] = Array.from({ length: 8 }, () => {
    const name = faker.person.fullName();
    return {
      id: faker.string.uuid(),
      name,
      email: faker.internet.email().toLowerCase(),
    };
  });

  const tasks: Task[] = Array.from({ length: TASK_COUNT }, (_, i) => {
    const status = faker.helpers.arrayElement(TASK_STATUSES);
    return {
      id: faker.string.uuid(),
      title: faker.hacker.phrase(),
      description: faker.lorem.sentences({ min: 1, max: 3 }),
      status,
      priority: faker.helpers.arrayElement(TASK_PRIORITIES),
      assigneeId: faker.helpers.maybe(() => faker.helpers.arrayElement(users).id, {
        probability: 0.8,
      }) ?? null,
      tags: faker.helpers.arrayElements(TAG_POOL, { min: 0, max: 3 }),
      dueDate:
        faker.helpers.maybe(() => faker.date.soon({ days: 60 }).toISOString(), {
          probability: 0.7,
        }) ?? null,
      order: i,
      createdAt: faker.date.recent({ days: 90 }).toISOString(),
    };
  });

  return { tasks, users };
}

function readStored(): DbShape | null {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DbShape;
  } catch {
    return null;
  }
}

let db: DbShape = readStored() ?? seed();

function persist(next: DbShape = db) {
  db = next;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }
}

persist(db); // ensure the seeded state is written on first run

/** Test helper: wipe persisted state and reseed deterministically. */
export function resetDb() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
  db = seed();
  persist(db);
}

export const dbApi = {
  listTasks: (): Task[] => [...db.tasks].sort((a, b) => a.order - b.order),
  getTask: (id: string) => db.tasks.find((t) => t.id === id),
  addTask: (task: Task) => {
    persist({ ...db, tasks: [...db.tasks, task] });
    return task;
  },
  patchTask: (id: string, patch: Partial<Task>) => {
    const next = db.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t));
    persist({ ...db, tasks: next });
    return next.find((t) => t.id === id);
  },
  deleteTask: (id: string) => {
    persist({ ...db, tasks: db.tasks.filter((t) => t.id !== id) });
  },
  listUsers: (): User[] => db.users,
  nextOrder: () => db.tasks.reduce((max, t) => Math.max(max, t.order), 0) + 1,
};
