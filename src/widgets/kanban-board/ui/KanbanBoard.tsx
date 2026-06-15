import { useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { TaskCard, useTaskStore, type TaskStatus } from '@/entities/task';
import { useUserStore } from '@/entities/user';
import { useFilteredTasks } from '@/features/task-filters';
import { useTaskFormStore } from '@/features/task-form';
import { buildColumns, orderForIndex } from '../lib/columns';
import { BoardColumn } from './BoardColumn';
import styles from './KanbanBoard.module.scss';

export function KanbanBoard() {
  const tasks = useFilteredTasks();
  const moveTask = useTaskStore((s) => s.moveTask);
  const usersById = useUserStore((s) => s.byId);
  const openEdit = useTaskFormStore((s) => s.openEdit);
  const [activeId, setActiveId] = useState<string | null>(null);

  const columns = useMemo(() => buildColumns(tasks), [tasks]);
  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const assigneeName = (id: string | null) => (id ? usersById[id]?.name : undefined);

  const onDragStart = (e: DragStartEvent) => setActiveId(e.active.id as string);

  const onDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = e;
    if (!over) return;

    const moved = tasks.find((t) => t.id === active.id);
    if (!moved) return;

    const overId = over.id as string;
    const targetStatus: TaskStatus = overId.startsWith('col:')
      ? (overId.slice(4) as TaskStatus)
      : (tasks.find((t) => t.id === overId)?.status ?? moved.status);

    const columnTasks = columns
      .find((c) => c.status === targetStatus)!
      .tasks.filter((t) => t.id !== moved.id);

    let index = columnTasks.length;
    if (!overId.startsWith('col:')) {
      const overIdx = columnTasks.findIndex((t) => t.id === overId);
      if (overIdx >= 0) index = overIdx;
    }

    const newOrder = orderForIndex(columnTasks, index);
    if (moved.status === targetStatus && moved.order === newOrder) return;
    void moveTask(moved.id, targetStatus, newOrder);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className={styles.board}>
        {columns.map((col) => (
          <BoardColumn
            key={col.status}
            status={col.status}
            title={col.title}
            tasks={col.tasks}
            assigneeName={assigneeName}
            onCardClick={openEdit}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <TaskCard task={activeTask} assigneeName={assigneeName(activeTask.assigneeId)} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
