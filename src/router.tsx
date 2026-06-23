import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { SintesisPage } from '@/pages/SintesisPage';
import { FlashcardsStudyPage } from '@/pages/FlashcardsStudyPage';
import { ChatPage } from '@/pages/ChatPage';
import { AlertasPage } from '@/pages/AlertasPage';
import { RedesApoyoPage } from '@/pages/RedesApoyoPage';
import { PerfilPage } from '@/pages/PerfilPage';
import { useAuthStore } from '@/store/useAuthStore';
import type { Role } from '@/types/user';

function RequireAuth({ children, roles }: { children: React.ReactNode; roles?: Role[] }) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

const protectedRoutes: RouteObject[] = [
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/sintesis', element: <SintesisPage /> },
  { path: '/sintesis/flashcards/:documentId', element: <FlashcardsStudyPage /> },
  { path: '/chat', element: <ChatPage /> },
  { path: '/alertas', element: <AlertasPage /> },
  { path: '/redes-apoyo', element: <RedesApoyoPage /> },
  { path: '/perfil', element: <PerfilPage /> },
];

const wrapped: RouteObject[] = protectedRoutes.map((r) => {
  const path = r.path ?? '';
  const roles: Role[] | undefined = path === '/alertas'
    ? ['tutor']
    : path === '/sintesis' || path.startsWith('/sintesis/') || path === '/chat' || path === '/redes-apoyo'
    ? ['estudiante']
    : undefined;
  return {
    ...r,
    element: (
      <RequireAuth roles={roles}>
        {r.element}
      </RequireAuth>
    ),
  };
});

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: wrapped,
  },
  { path: '*', element: <Navigate to="/login" replace /> },
]);
