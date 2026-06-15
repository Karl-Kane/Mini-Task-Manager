import { memo } from 'react';
import { Card, Tag, Tooltip, Avatar } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import type { Task } from '../model/types';
import { PRIORITY_COLOR, PRIORITY_LABEL } from '../lib/labels';
import styles from './TaskCard.module.scss';

interface TaskCardProps {
  task: Task;
  assigneeName?: string;
  onClick?: (task: Task) => void;
}

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('ru-RU') : null;

function TaskCardComponent({ task, assigneeName, onClick }: TaskCardProps) {
  const due = formatDate(task.dueDate);

  return (
    <Card
      size="small"
      hoverable
      className={styles.card}
      onClick={() => onClick?.(task)}
      data-testid="task-card"
    >
      <div className={styles.header}>
        <span className={styles.title}>{task.title}</span>
        <Tag color={PRIORITY_COLOR[task.priority]} className={styles.priority}>
          {PRIORITY_LABEL[task.priority]}
        </Tag>
      </div>

      {task.tags.length > 0 && (
        <div className={styles.tags}>
          {task.tags.map((tag) => (
            <Tag key={tag} variant="filled">
              {tag}
            </Tag>
          ))}
        </div>
      )}

      <div className={styles.footer}>
        {due && (
          <span className={styles.due}>
            <CalendarOutlined /> {due}
          </span>
        )}
        {assigneeName && (
          <Tooltip title={assigneeName}>
            <Avatar size="small">{assigneeName.charAt(0).toUpperCase()}</Avatar>
          </Tooltip>
        )}
      </div>
    </Card>
  );
}

export const TaskCard = memo(TaskCardComponent);
