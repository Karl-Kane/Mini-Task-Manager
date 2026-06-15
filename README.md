# Mini Task Manager — Kanban + виртуализированная таблица

Мини-таск-менеджер с двумя представлениями над одними данными: **Kanban-доска**
с drag-and-drop и **виртуализированная таблица** с сортировкой и фильтрами.
Проект собран как демонстрация продуктового фронтенда на современном стеке
(React 19, TypeScript, Feature-Sliced Design).


> Бэкенда нет — REST API эмулируется через **MSW** прямо в браузере, данные
> (≈800 задач, сгенерированных faker) персистятся в `localStorage`, поэтому
> демо «живое»: созданные и перемещённые задачи сохраняются между перезагрузками.


## Возможности

- **Kanban-доска** с перетаскиванием задач между колонками (`@dnd-kit`),
  оптимистичное обновление с откатом при ошибке API.
- **Таблица** с виртуализацией строк (`@tanstack/react-virtual` +
  `@tanstack/react-table`): плавно работает на сотнях задач, рендерится только
  видимое окно строк. Сортировка по любой колонке, sticky-заголовок.
- **Фильтры** (поиск, статус, приоритет, исполнитель) — общий стор, применяется
  сразу к обоим представлениям.
- **Формы** создания/редактирования (`react-hook-form` + `Zod`) с валидацией и
  обработкой ошибок; Zod-схема — единый источник правды для типов и валидации.
- Явные состояния **загрузки / ошибки / пустого результата**.
- **Тёмная тема** (Ant Design `ConfigProvider` + `theme.darkAlgorithm`), выбор
  сохраняется в `localStorage`.
- Адаптивная вёрстка, русская локализация интерфейса.

## Стек

| Область | Технологии |
| --- | --- |
| Ядро | React 19, TypeScript, Vite |
| Архитектура | Feature-Sliced Design |
| UI | Ant Design v6, SCSS / CSS Modules |
| Состояние | Zustand |
| Формы и валидация | react-hook-form, Zod |
| Данные | Axios + MSW (mock REST API), faker |
| Таблица / DnD | @tanstack/react-table, @tanstack/react-virtual, @dnd-kit |
| Роутинг | React Router v7 |
| Тесты | Vitest, React Testing Library |
| Качество | ESLint (flat config), Prettier, Steiger (контроль границ FSD) |

## Архитектура (Feature-Sliced Design)

```
src/
  app/        # провайдеры (Router, AntD ConfigProvider + тема), MSW, глобальные стили
  pages/      # board, table — тонкие сборки виджетов
  widgets/    # app-layout, kanban-board, task-table
  features/   # task-form, task-filters, theme-toggle
  entities/   # task (модель/api/стор/UI-карточка), user
  shared/     # api (axios), переиспользуемая инфраструктура
```

Правила слоёв форсятся линтером **Steiger** (`npm run lint:fsd`): слой импортирует
только нижележащие слои, срезы общаются через публичный API (`index.ts`).

> Нюанс: MSW-инфраструктура живёт в `app/mocks`, а не в `shared`, потому что
> ей нужны доменные модели из `entities` — `shared` импортировать их не вправе.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
```

### Скрипты

| Скрипт | Назначение |
| --- | --- |
| `npm run dev` | дев-сервер Vite |
| `npm run build` | прод-сборка (tsc + vite) |
| `npm run preview` | предпросмотр прод-сборки |
| `npm run test` | юнит/интеграционные тесты (Vitest) |
| `npm run lint` | ESLint |
| `npm run lint:fsd` | проверка границ FSD (Steiger) |
| `npm run format` | Prettier |
| `npm run typecheck` | проверка типов без эмита |

## Mock API

REST-эндпоинты (`/api/tasks`, `/api/users`) перехватывает MSW — и в браузере, и
в тестах (`msw/node`). Данные хранятся в `localStorage` под ключом `mtm.db.v1`.
Чтобы сбросить демо к исходному состоянию — очистите этот ключ в DevTools.

## Тесты

Покрыты разные уровни: чистая функция фильтрации, рендер компонента (`TaskCard`),
валидация формы и интеграция стора с API через MSW.

```bash
npm run test
```



