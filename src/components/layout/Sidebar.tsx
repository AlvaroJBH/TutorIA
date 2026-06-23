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
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import type { Role } from '@/types/user';
import { LogoMark } from '@/components/ui/Logo';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: Role[];
  description: string;
};

const NAV: NavItem[] = [
  {
    to: '/dashboard',
    label: 'Panel',
    icon: LayoutDashboard,
    roles: ['estudiante', 'tutor'],
    description: 'Resumen general',
  },
  {
    to: '/sintesis',
    label: 'Síntesis y Flashcards',
    icon: FileText,
    roles: ['estudiante'],
    description: 'Documentos y estudio',
  },
  {
    to: '/chat',
    label: 'Chat IA',
    icon: MessagesSquare,
    roles: ['estudiante'],
    description: 'Asistente empático',
  },
  {
    to: '/alertas',
    label: 'Alertas',
    icon: AlertTriangle,
    roles: ['tutor'],
    description: 'Riesgo y seguimiento',
  },
  {
    to: '/redes-apoyo',
    label: 'Redes de apoyo',
    icon: Users,
    roles: ['estudiante'],
    description: 'Compañeros y grupos',
  },
  {
    to: '/perfil',
    label: 'Perfil',
    icon: UserCircle,
    roles: ['estudiante', 'tutor'],
    description: 'Tu cuenta',
  },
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

  const visible = NAV.filter((item) => (role ? item.roles.includes(role) : false));

  return (
    <>
      {/* Mobile overlay */}
      <button
        type="button"
        aria-label="Cerrar menú"
        onClick={onClose}
        className={[
          'fixed inset-0 z-30 bg-ink/30 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        tabIndex={open ? 0 : -1}
      />

      <aside
        aria-label="Navegación principal"
        className={[
          'fixed inset-y-0 left-0 z-40 w-72 border-r border-ink-line/60 bg-surface',
          'flex flex-col transition-transform duration-300 ease-smooth',
          'lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          'shadow-lifted lg:shadow-none',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-ink-line/60 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 text-ink" />
            <div>
              <p className="font-display text-base font-semibold leading-none tracking-tight">
                TutorIA
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-eyebrow text-ink-muted">
                IESTP Huaycán
              </p>
            </div>
          </div>
          <button
            className="btn-icon lg:hidden"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="eyebrow px-3 pb-2">Navegación</p>
          <ul className="space-y-1">
            {visible.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      [
                        'group relative flex items-start gap-3 rounded-lg px-3 py-2.5',
                        'transition-all duration-200',
                        isActive
                          ? 'bg-ink text-paper shadow-paper'
                          : 'text-ink-soft hover:bg-paper-deep hover:text-ink',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={[
                            'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md transition-colors',
                            isActive
                              ? 'bg-paper/15 text-paper'
                              : 'bg-paper-deep text-ink-muted group-hover:text-ink',
                          ].join(' ')}
                        >
                          <Icon size={15} strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-tight">
                            {item.label}
                          </span>
                          <span
                            className={[
                              'mt-0.5 block text-[11px] leading-tight',
                              isActive ? 'text-paper/65' : 'text-ink-muted',
                            ].join(' ')}
                          >
                            {item.description}
                          </span>
                        </span>
                        {isActive && (
                          <span
                            aria-hidden
                            className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-iris-400"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User block */}
        {user && (
          <div className="border-t border-ink-line/60 px-3 py-3">
            <div className="surface-warm mb-3 flex items-center gap-3 px-3 py-2.5">
              <Avatar name={user.nombre} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold leading-tight">
                  {user.nombre}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-muted">
                  <Badge
                    variant={user.role === 'tutor' ? 'dusk' : 'brand'}
                    className="!text-[9px]"
                  >
                    {user.role}
                  </Badge>
                  {user.ciclo ? (
                    <span className="font-mono">ciclo {user.ciclo}</span>
                  ) : null}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="btn-ghost w-full justify-start"
            >
              <LogOut size={15} />
              <span>Cerrar sesión</span>
            </button>
            <p className="mt-2 flex items-center gap-1 px-1 text-[10px] text-ink-faint">
              <Sparkles size={10} />
              Prototipo v0.2 · Datos simulados
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

// keeps the import alive without warning
void GraduationCap;
