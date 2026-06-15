import { Input, Select, Space, Button } from 'antd';
import { ClearOutlined } from '@ant-design/icons';
import {
  TASK_STATUSES,
  TASK_PRIORITIES,
  STATUS_LABEL,
  PRIORITY_LABEL,
} from '@/entities/task';
import { useUserStore } from '@/entities/user';
import { useFiltersStore } from '../model/filters.store';

export function TaskFilters() {
  const users = useUserStore((s) => s.users);
  const {
    search,
    statuses,
    priorities,
    assigneeId,
    setSearch,
    setStatuses,
    setPriorities,
    setAssignee,
    reset,
  } = useFiltersStore();

  return (
    <Space wrap size="small" style={{ width: '100%' }}>
      <Input.Search
        allowClear
        placeholder="Поиск по названию"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: 220 }}
      />
      <Select
        mode="multiple"
        allowClear
        placeholder="Статус"
        value={statuses}
        onChange={setStatuses}
        style={{ minWidth: 160 }}
        options={TASK_STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
      />
      <Select
        mode="multiple"
        allowClear
        placeholder="Приоритет"
        value={priorities}
        onChange={setPriorities}
        style={{ minWidth: 160 }}
        options={TASK_PRIORITIES.map((p) => ({ value: p, label: PRIORITY_LABEL[p] }))}
      />
      <Select
        allowClear
        placeholder="Исполнитель"
        value={assigneeId}
        onChange={(v) => setAssignee(v ?? null)}
        style={{ minWidth: 180 }}
        options={users.map((u) => ({ value: u.id, label: u.name }))}
      />
      <Button icon={<ClearOutlined />} onClick={reset}>
        Сбросить
      </Button>
    </Space>
  );
}
