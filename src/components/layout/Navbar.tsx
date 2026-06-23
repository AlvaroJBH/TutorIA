import { Menu, Bell, Search } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const user = useAuthStore((s) => s.user);
  const pendingAlerts = useAlertStore(
    (s) => s.alerts.filter((a) => a.estado === 'pendiente').length,
  );

  return (
    <header className="h-16 bg-white border-b border-ink-100 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-20">
      <button
        className="lg:hidden p-2 rounded-lg hover:bg-ink-50 text-ink-600"
        onClick={onMenuClick}
        aria-label="Abrir menú"
      >
        <Menu size={20} />
      </button>
      <div className="flex-1 flex items-center gap-2 max-w-md">
        <div className="relative w-full">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
          />
          <input
            type="text"
            placeholder="Buscar documentos, temas, compañeros…"
            className="input pl-9 py-1.5 text-sm"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          className="relative p-2 rounded-lg hover:bg-ink-50 text-ink-600"
          aria-label="Notificaciones"
        >
          <Bell size={18} />
          {pendingAlerts > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-alert-high rounded-full" />
          )}
        </button>
        {user && (
          <div className="flex items-center gap-2 pl-2 border-l border-ink-100">
            <div className="w-8 h-8 rounded-full bg-brand-700 text-white grid place-items-center text-sm font-semibold">
              {user.nombre.charAt(0)}
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-ink-800 leading-tight">
                {user.nombre}
              </p>
              <p className="text-[10px] text-ink-500 uppercase tracking-wider">
                {user.role}
                {user.ciclo ? ` · ciclo ${user.ciclo}` : ''}
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
