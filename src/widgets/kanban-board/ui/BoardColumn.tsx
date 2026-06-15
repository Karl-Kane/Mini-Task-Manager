import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Badge, Typography } from 'antd';
import type { Task, TaskStatus } from '@/entities/task';
import { SortableTaskCard } from './SortableTaskCard';
import styles from './KanbanBoard.module.scss';

interface BoardColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  assigneeName: (id: string | null) => string | undefined;
  onCardClick: (task: Task) => void;
}

export function BoardColumn({
  status,
  title,
  tasks,
  assigneeName,
  onCardClick,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: `col:${status}`, data: { status } });

  return (
    <section className={styles.column}>
      <header className={styles.columnHeader}>
        <Typography.Text strong>{title}</Typography.Text>
        <Badge count={tasks.length} showZero color="blue" />
      </header>
      <div
        ref={setNodeRef}
        className={`${styles.columnBody} ${isOver ? styles.columnBodyOver : ''}`}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              assigneeName={assigneeName(task.assigneeId)}
              onClick={onCardClick}
            />
          ))}
        </SortableContext>
        {tasks.length === 0 && <div className={styles.empty}>Перетащите задачу сюда</div>}
      </div>
    </section>
  );
}
