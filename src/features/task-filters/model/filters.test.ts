import { describe, expect, it } from 'vitest';
import type { Task } from '@/entities/task';
import { matchesFilters } from './filters.store';

const base: Task = {
  id: '1',
  title: 'Рефакторинг авторизации',
  description: '',
  status: 'in_progress',
  priority: 'high',
  assigneeId: 'u1',
  tags: [],
  dueDate: null,
  order: 0,
  createdAt: '2026-06-01T00:00:00.000Z',
};

const empty = {
  search: '',
  statuses: [] as Task['status'][],
  priorities: [] as Task['priority'][],
  assigneeId: null as string | null,
};

describe('matchesFilters', () => {
  it('passes everything when no filters are active', () => {
    expect(matchesFilters(base, empty)).toBe(true);
  });

  it('matches case-insensitive substring search on title', () => {
    expect(matchesFilters(base, { ...empty, search: 'АВТОРИЗ' })).toBe(true);
    expect(matchesFilters(base, { ...empty, search: 'дизайн' })).toBe(false);
  });

  it('filters by status, priority and assignee', () => {
    expect(matchesFilters(base, { ...empty, statuses: ['done'] })).toBe(false);
    expect(matchesFilters(base, { ...empty, priorities: ['high'] })).toBe(true);
    expect(matchesFilters(base, { ...empty, assigneeId: 'u2' })).toBe(false);
  });
});
