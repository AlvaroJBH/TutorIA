import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  MessagesSquare,
  AlertTriangle,
  Users,
  UserCircle,
  GraduationCap,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import type { Role } from '@/types/user';

const NAV: Array<{
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: Role[];
}> = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['estudiante', 'tutor'] },
  { to: '/sintesis', label: 'Síntesis y Flashcards', icon: FileText, roles: ['estudiante'] },
  { to: '/chat', label: 'Chat IA', icon: MessagesSquare, roles: ['estudiante'] },
  { to: '/alertas', label: 'Alertas', icon: AlertTriangle, roles: ['tutor'] },
  { to: '/redes-apoyo', label: 'Redes de Apoyo', icon: Users, roles: ['estudiante'] },
  { to: '/perfil', label: 'Perfil', icon: UserCircle, roles: ['estudiante', 'tutor'] },
];

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const role = user?.role;

  return (
    <>
      {/* Overlay en mobile */}
      <div
        className={`fixed inset-0 bg-black/30 z-30 lg:hidden transition-opacity ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-white border-r border-ink-100 flex flex-col transform transition-transform ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-ink-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-brand-700 text-white grid place-items-center">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-ink-900 leading-tight">TutorIA</p>
              <p className="text-[10px] text-ink-500 uppercase tracking-wider">IESTP Huaycán</p>
            </div>
          </div>
          <button
            className="lg:hidden p-1 text-ink-500 hover:text-ink-700"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin">
          <ul className="space-y-1">
            {NAV.filter((item) => (role ? item.roles.includes(role) : false)).map(
              (item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-brand-50 text-brand-800'
                            : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                        }`
                      }
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              },
            )}
          </ul>
        </nav>

        <div className="border-t border-ink-100 p-3">
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full text-left text-sm text-ink-600 hover:text-ink-900 px-3 py-2 rounded-lg hover:bg-ink-50"
          >
            Cerrar sesión
          </button>
          <p className="text-[10px] text-ink-400 px-3 mt-2">
            Prototipo v0.1 · Datos simulados
          </p>
        </div>
      </aside>
    </>
  );
}
