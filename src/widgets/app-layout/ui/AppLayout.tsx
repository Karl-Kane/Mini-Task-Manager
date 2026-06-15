import { useEffect } from 'react';
import { Layout, Button, Segmented, Typography, Spin, Alert } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useTaskStore } from '@/entities/task';
import { useUserStore } from '@/entities/user';
import { ThemeToggle } from '@/features/theme-toggle';
import { TaskFilters } from '@/features/task-filters';
import { useTaskFormStore } from '@/features/task-form';
import styles from './AppLayout.module.scss';

const { Header, Content } = Layout;

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const openCreate = useTaskFormStore((s) => s.openCreate);
  const view = location.pathname.startsWith('/table') ? '/table' : '/board';

  const status = useTaskStore((s) => s.status);
  const error = useTaskStore((s) => s.error);
  const fetchTasks = useTaskStore((s) => s.fetchTasks);
  const fetchUsers = useUserStore((s) => s.fetchUsers);

  // Single bootstrap for both views — switching board/table won't refetch.
  useEffect(() => {
    void fetchUsers();
    void fetchTasks();
  }, [fetchTasks, fetchUsers]);

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <Typography.Title level={4} className={styles.brand}>
          Mini Task Manager
        </Typography.Title>
        <Segmented
          value={view}
          onChange={(v) => navigate(v as string)}
          options={[
            { label: 'Доска', value: '/board' },
            { label: 'Таблица', value: '/table' },
          ]}
        />
        <div className={styles.actions}>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            Новая задача
          </Button>
          <ThemeToggle />
        </div>
      </Header>
      <Content className={styles.content}>
        <div className={styles.filters}>
          <TaskFilters />
        </div>
        <div className={styles.view}>
          {status === 'loading' && (
            <div className={styles.center}>
              <Spin size="large" />
            </div>
          )}
          {status === 'error' && (
            <Alert
              type="error"
              showIcon
              message="Не удалось загрузить задачи"
              description={error}
              action={
                <Button size="small" onClick={() => void fetchTasks()}>
                  Повторить
                </Button>
              }
            />
          )}
          {status === 'success' && <Outlet />}
        </div>
      </Content>
    </Layout>
  );
}
