import { ConfigProvider, App as AntdApp, theme } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { RouterProvider } from 'react-router-dom';
import { useThemeStore } from '@/features/theme-toggle';
import { TaskFormDrawer } from '@/features/task-form';
import { router } from '../router';

export function AppProviders() {
  const mode = useThemeStore((s) => s.mode);

  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        algorithm: mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <AntdApp style={{ height: '100%' }}>
        <RouterProvider router={router} />
        {/* Global, mounted once — driven by the task-form store. */}
        <TaskFormDrawer />
      </AntdApp>
    </ConfigProvider>
  );
}
