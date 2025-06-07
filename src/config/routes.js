import { lazy } from 'react';

const routes = [
  {
    path: '/',
    element: lazy(() => import('../pages/Dashboard')),
    protected: true,
  },
  {
    path: '/login',
    element: lazy(() => import('../features/auth/Login')),
    protected: false,
  },
  {
    path: '/inventory',
    element: lazy(() => import('../features/inventory/Inventory')),
    protected: true,
  },
  {
    path: '/pos',
    element: lazy(() => import('../features/pos/POS')),
    protected: true,
  },
  {
    path: '/reports',
    element: lazy(() => import('../features/reports/Reports')),
    protected: true,
  },
  {
    path: '/settings',
    element: lazy(() => import('../features/settings/Settings')),
    protected: true,
  },
];

export default routes; 