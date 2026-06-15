import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { App as AntdApp, ConfigProvider } from 'antd';
import { TaskFormDrawer } from './TaskFormDrawer';
import { useTaskFormStore } from '../model/form.store';

const renderDrawer = () =>
  render(
    <ConfigProvider>
      <AntdApp>
        <TaskFormDrawer />
      </AntdApp>
    </ConfigProvider>,
  );

afterEach(() => useTaskFormStore.setState({ open: false, editing: null }));

describe('TaskFormDrawer validation', () => {
  it('shows a Zod validation error when title is empty', async () => {
    useTaskFormStore.setState({ open: true, editing: null });
    renderDrawer();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Сохранить' }));

    expect(await screen.findByText('Введите название')).toBeInTheDocument();
  });
});
