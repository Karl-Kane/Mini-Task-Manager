import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskCard } from '@/entities/task';
import type { Task } from '@/entities/task';

interface SortableTaskCardProps {
  task: Task;
  assigneeName?: string;
  onClick?: (task: Task) => void;
}

export function SortableTaskCard({ task, assigneeName, onClick }: SortableTaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id, data: { status: task.status } });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
      {...attributes}
      {...listeners}
    >
      <TaskCard task={task} assigneeName={assigneeName} onClick={onClick} />
    </div>
  );
}
