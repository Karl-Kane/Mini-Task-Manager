import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TaskCard } from './TaskCard';
import type { Task } from '../model/types';

const task: Task = {
  id: '1',
  title: 'Починить логин',
  description: '',
  status: 'todo',
  priority: 'high',
  assigneeId: 'u1',
  tags: ['bug', 'auth'],
  dueDate: '2026-07-01T00:00:00.000Z',
  order: 0,
  createdAt: '2026-06-01T00:00:00.000Z',
};

describe('TaskCard', () => {
  it('renders title, localized priority, tags and assignee initial', () => {
    render(<TaskCard task={task} assigneeName="Анна" />);

    expect(screen.getByText('Починить логин')).toBeInTheDocument();
    expect(screen.getByText('Высокий')).toBeInTheDocument();
    expect(screen.getByText('bug')).toBeInTheDocument();
    expect(screen.getByText('01.07.2026')).toBeInTheDocument();
    expect(screen.getByText('А')).toBeInTheDocument(); // avatar initial
  });
});
