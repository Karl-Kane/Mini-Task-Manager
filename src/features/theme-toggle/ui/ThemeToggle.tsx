import { Button } from 'antd';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { useThemeStore } from '../model/theme.store';

export function ThemeToggle() {
  const mode = useThemeStore((s) => s.mode);
  const toggle = useThemeStore((s) => s.toggle);

  return (
    <Button
      type="text"
      aria-label="Переключить тему"
      icon={mode === 'light' ? <MoonOutlined /> : <SunOutlined />}
      onClick={toggle}
    />
  );
}
