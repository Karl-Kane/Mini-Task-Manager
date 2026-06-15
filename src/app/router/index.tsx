import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/widgets/app-layout';
import { BoardPage } from '@/pages/board';
import { TablePage } from '@/pages/table';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/board" replace /> },
      { path: 'board', element: <BoardPage /> },
      { path: 'table', element: <TablePage /> },
      { path: '*', element: <Navigate to="/board" replace /> },
    ],
  },
]);
