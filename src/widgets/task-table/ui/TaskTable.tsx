import { useMemo, useRef, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Tag, Empty, theme } from 'antd';
import { CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons';
import {
  TASK_PRIORITIES,
  STATUS_LABEL,
  PRIORITY_LABEL,
  PRIORITY_COLOR,
  type Task,
} from '@/entities/task';
import { useUserStore } from '@/entities/user';
import { useFilteredTasks } from '@/features/task-filters';
import { useTaskFormStore } from '@/features/task-form';
import styles from './TaskTable.module.scss';

const columnHelper = createColumnHelper<Task>();
const ROW_HEIGHT = 44;
const GRID = '2fr 1fr 1fr 1.4fr 1fr 1.6fr';

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('ru-RU') : '—';

export function TaskTable() {
  const tasks = useFilteredTasks();
  const usersById = useUserStore((s) => s.byId);
  const openEdit = useTaskFormStore((s) => s.openEdit);
  const [sorting, setSorting] = useState<SortingState>([]);
  const { token } = theme.useToken();

  const columns = useMemo(
    () => [
      columnHelper.accessor('title', { header: 'Название' }),
      columnHelper.accessor('status', {
        header: 'Статус',
        cell: (c) => STATUS_LABEL[c.getValue()],
      }),
      columnHelper.accessor('priority', {
        header: 'Приоритет',
        cell: (c) => (
          <Tag color={PRIORITY_COLOR[c.getValue()]}>{PRIORITY_LABEL[c.getValue()]}</Tag>
        ),
        // Sort by pipeline rank, not alphabetically.
        sortingFn: (a, b) =>
          TASK_PRIORITIES.indexOf(a.original.priority) -
          TASK_PRIORITIES.indexOf(b.original.priority),
      }),
      columnHelper.accessor('assigneeId', {
        header: 'Исполнитель',
        cell: (c) => usersById[c.getValue() ?? '']?.name ?? '—',
      }),
      columnHelper.accessor('dueDate', {
        header: 'Срок',
        cell: (c) => formatDate(c.getValue()),
      }),
      columnHelper.accessor('tags', {
        header: 'Теги',
        enableSorting: false,
        cell: (c) =>
          c.getValue().length
            ? c.getValue().map((t) => (
                <Tag key={t} variant="filled">
                  {t}
                </Tag>
              ))
            : '—',
      }),
    ],
    [usersById],
  );

  const table = useReactTable({
    data: tasks,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;
  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  });

  if (tasks.length === 0) {
    return <Empty description="Задачи не найдены" style={{ marginTop: 64 }} />;
  }

  return (
    <div className={styles.wrapper} style={{ borderColor: token.colorBorderSecondary }}>
      {/* Sticky header lives outside the scroll body so it stays put. */}
      <div
        className={styles.header}
        style={{ gridTemplateColumns: GRID, background: token.colorFillAlter }}
      >
        {table.getHeaderGroups()[0].headers.map((header) => {
          const sortDir = header.column.getIsSorted();
          return (
            <div
              key={header.id}
              className={styles.headerCell}
              role="columnheader"
              onClick={header.column.getToggleSortingHandler()}
              style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
              {sortDir === 'asc' && <CaretUpOutlined />}
              {sortDir === 'desc' && <CaretDownOutlined />}
            </div>
          );
        })}
      </div>

      <div ref={parentRef} className={styles.body}>
        <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
          {virtualizer.getVirtualItems().map((vItem) => {
            const row = rows[vItem.index];
            return (
              <div
                key={row.id}
                className={styles.row}
                role="row"
                onClick={() => openEdit(row.original)}
                style={{
                  gridTemplateColumns: GRID,
                  height: vItem.size,
                  transform: `translateY(${vItem.start}px)`,
                  borderColor: token.colorBorderSecondary,
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <div key={cell.id} className={styles.cell}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.footer}>Всего задач: {rows.length}</div>
    </div>
  );
}
