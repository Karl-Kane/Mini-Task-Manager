import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Drawer,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Space,
  Popconfirm,
  App,
} from 'antd';
import dayjs from 'dayjs';
import {
  taskFormSchema,
  useTaskStore,
  TASK_STATUSES,
  TASK_PRIORITIES,
  STATUS_LABEL,
  PRIORITY_LABEL,
  type TaskFormValues,
} from '@/entities/task';
import { useUserStore } from '@/entities/user';
import { useTaskFormStore } from '../model/form.store';

const EMPTY: TaskFormValues = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  assigneeId: null,
  tags: [],
  dueDate: null,
};

export function TaskFormDrawer() {
  const { message } = App.useApp();
  const { open, editing, close } = useTaskFormStore();
  const users = useUserStore((s) => s.users);
  const createTask = useTaskStore((s) => s.createTask);
  const updateTask = useTaskStore((s) => s.updateTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: EMPTY,
  });

  // Sync form values when opening for create vs edit.
  useEffect(() => {
    if (!open) return;
    reset(editing ? { ...EMPTY, ...editing } : EMPTY);
  }, [open, editing, reset]);

  const onSubmit = async (values: TaskFormValues) => {
    try {
      if (editing) {
        await updateTask(editing.id, values);
        message.success('Задача обновлена');
      } else {
        await createTask(values);
        message.success('Задача создана');
      }
      close();
    } catch {
      message.error('Не удалось сохранить задачу');
    }
  };

  const onDelete = async () => {
    if (!editing) return;
    await deleteTask(editing.id);
    message.success('Задача удалена');
    close();
  };

  return (
    <Drawer
      title={editing ? 'Редактирование задачи' : 'Новая задача'}
      open={open}
      onClose={close}
      styles={{ wrapper: { width: 460 } }}
      destroyOnHidden
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {editing ? (
            <Popconfirm title="Удалить задачу?" onConfirm={onDelete} okText="Да" cancelText="Нет">
              <Button danger>Удалить</Button>
            </Popconfirm>
          ) : (
            <span />
          )}
          <Space>
            <Button onClick={close}>Отмена</Button>
            <Button type="primary" loading={isSubmitting} onClick={handleSubmit(onSubmit)}>
              Сохранить
            </Button>
          </Space>
        </div>
      }
    >
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
        <Form.Item
          label="Название"
          required
          validateStatus={errors.title ? 'error' : ''}
          help={errors.title?.message}
        >
          <Controller
            name="title"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Что нужно сделать" />}
          />
        </Form.Item>

        <Form.Item
          label="Описание"
          validateStatus={errors.description ? 'error' : ''}
          help={errors.description?.message}
        >
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input.TextArea {...field} rows={3} />}
          />
        </Form.Item>

        <Form.Item label="Статус">
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={TASK_STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
              />
            )}
          />
        </Form.Item>

        <Form.Item label="Приоритет">
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={TASK_PRIORITIES.map((p) => ({ value: p, label: PRIORITY_LABEL[p] }))}
              />
            )}
          />
        </Form.Item>

        <Form.Item label="Исполнитель">
          <Controller
            name="assigneeId"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                allowClear
                placeholder="Не назначен"
                onChange={(v) => field.onChange(v ?? null)}
                options={users.map((u) => ({ value: u.id, label: u.name }))}
              />
            )}
          />
        </Form.Item>

        <Form.Item label="Теги">
          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <Select {...field} mode="tags" placeholder="Добавьте теги" />
            )}
          />
        </Form.Item>

        <Form.Item label="Срок">
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                style={{ width: '100%' }}
                value={field.value ? dayjs(field.value) : null}
                onChange={(d) => field.onChange(d ? d.toISOString() : null)}
              />
            )}
          />
        </Form.Item>
      </Form>
    </Drawer>
  );
}
