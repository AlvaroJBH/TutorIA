import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { LogoMark } from '@/components/ui/Logo';
import { Tooltip } from '@/components/ui/Tooltip';

const SEARCH_HINTS = [
  { label: 'Mis flashcards', to: '/sintesis' },
  { label: 'Chat con TutorIA', to: '/chat' },
  { label: 'Compañeros sugeridos', to: '/redes-apoyo' },
  { label: 'Alertas recientes', to: '/alertas' },
];

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const pendingAlerts = useAlertStore(
    (s) => s.alerts.filter((a) => a.estado === 'pendiente').length,
  );
  const highSeverity = useAlertStore(
    (s) => s.alerts.filter((a) => a.estado === 'pendiente' && a.severidad === 'alto').length,
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const suggestions = useMemo(() => {
    if (!query) return SEARCH_HINTS.slice(0, 4);
    const q = query.toLowerCase();
    return SEARCH_HINTS.filter((s) => s.label.toLowerCase().includes(q));
  }, [query]);

  return (
    <header className="sticky top-0 z-20 border-b border-ink-line/60 bg-paper/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* Mobile brand */}
        <div className="flex items-center gap-2 lg:hidden">
          <LogoMark className="h-8 w-8 text-ink" />
          <span className="font-display text-sm font-semibold tracking-tight">
            TutorIA
          </span>
        </div>

        <button
          className="btn-icon lg:hidden"
          onClick={onMenuClick}
          aria-label="Abrir menú de navegación"
        >
          <Menu size={18} />
        </button>

        {/* Search */}
        <div className="relative ml-auto hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
              aria-hidden
            />
            <input
              type="search"
              role="searchbox"
              aria-label="Buscar en TutorIA"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 120)}
              placeholder="Buscar documentos, temas, compañeros…"
              className="field-input !py-2 pl-9 pr-16 text-sm"
            />
            <kbd
              aria-hidden
              className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-ink-line bg-paper-deep px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline-flex"
            >
              ⌘K
            </kbd>
          </div>
          {searchOpen && suggestions.length > 0 && (
            <div className="paper-card absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden shadow-lifted">
              <p className="eyebrow border-b border-ink-line/60 px-3 py-2">
                Atajos
              </p>
              <ul>
                {suggestions.map((s) => (
                  <li key={s.to}>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        navigate(s.to);
                        setQuery('');
                        setSearchOpen(false);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm text-ink-soft hover:bg-paper-deep"
                    >
                      <span>{s.label}</span>
                      <span className="font-mono text-[10px] uppercase text-ink-faint">
                        Ir
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right cluster */}
        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          {user?.role === 'tutor' && (
            <Tooltip
              content={
                pendingAlerts > 0
                  ? `${pendingAlerts} alertas pendientes · ${highSeverity} severidad alta`
                  : 'Sin alertas pendientes'
              }
            >
              <button
                onClick={() => navigate('/alertas')}
                className="btn-icon relative"
                aria-label={`Alertas (${pendingAlerts})`}
              >
                <Bell size={18} />
                {pendingAlerts > 0 && (
                  <span
                    aria-hidden
                    className={[
                      'absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full px-1 font-mono text-[9px] font-bold text-paper',
                      highSeverity > 0 ? 'bg-risk-high' : 'bg-iris-500',
                    ].join(' ')}
                  >
                    {pendingAlerts}
                  </span>
                )}
              </button>
            </Tooltip>
          )}

          {user && (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                onBlur={() => setTimeout(() => setMenuOpen(false), 150)}
                className="ml-1 flex items-center gap-2 rounded-lg pl-1 pr-2 transition-colors hover:bg-paper-deep"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Menú de usuario"
              >
                <Avatar name={user.nombre} size="sm" />
                <div className="hidden text-left lg:block">
                  <p className="text-xs font-semibold leading-tight">
                    {user.nombre.split(' ')[0]}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-eyebrow text-ink-muted">
                    {user.role}
                  </p>
                </div>
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  className="paper-card absolute right-0 top-full z-30 mt-1.5 w-56 overflow-hidden shadow-lifted animate-scale-in"
                >
                  <div className="border-b border-ink-line/60 px-3 py-2.5">
                    <p className="truncate text-sm font-semibold">{user.nombre}</p>
                    <p className="truncate text-xs text-ink-muted">{user.email}</p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <Badge variant={user.role === 'tutor' ? 'dusk' : 'brand'}>
                        {user.role}
                      </Badge>
                      {user.ciclo && (
                        <Badge variant="outline">Ciclo {user.ciclo}</Badge>
                      )}
                    </div>
                  </div>
                  <button
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/perfil');
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-ink-soft hover:bg-paper-deep"
                  >
                    <Avatar name={user.nombre} size="xs" />
                    Ver perfil
                  </button>
                  <button
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                      navigate('/login');
                    }}
                    className="flex w-full items-center gap-2 border-t border-ink-line/60 px-3 py-2.5 text-left text-sm text-risk-high hover:bg-red-50"
                  >
                    <LogOut size={15} />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
