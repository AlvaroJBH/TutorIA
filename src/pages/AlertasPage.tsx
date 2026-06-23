import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { AlertTable } from '@/components/alertas/AlertTable';
import type { EstadoAlerta, Severidad } from '@/types/alert';
import { useAlertStore } from '@/store/useAlertStore';
import { Card } from '@/components/ui/Card';

export function AlertasPage() {
  const alerts = useAlertStore((s) => s.alerts);
  const fetchAlerts = useAlertStore((s) => s.fetchAlerts);
  const resolveAlert = useAlertStore((s) => s.resolveAlert);
  const [filtroEstado, setFiltroEstado] = useState<EstadoAlerta | 'todos'>('todos');
  const [filtroSeveridad, setFiltroSeveridad] = useState<Severidad | 'todos'>('todos');

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  const filtered = useMemo(() => {
    return alerts.filter(
      (a) =>
        (filtroEstado === 'todos' || a.estado === filtroEstado) &&
        (filtroSeveridad === 'todos' || a.severidad === filtroSeveridad),
    );
  }, [alerts, filtroEstado, filtroSeveridad]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 flex items-center gap-2">
            <AlertTriangle className="text-alert-high" size={22} /> Alertas de riesgo
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Gestiona las alertas generadas automáticamente por el chat IA.
          </p>
        </div>
      </div>

      <Card padded>
        <div className="flex flex-wrap gap-3">
          <div>
            <label className="label">Estado</label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value as EstadoAlerta | 'todos')}
              className="input"
            >
              <option value="todos">Todos</option>
              <option value="pendiente">Pendientes</option>
              <option value="en_seguimiento">En seguimiento</option>
              <option value="atendida">Atendidas</option>
            </select>
          </div>
          <div>
            <label className="label">Severidad</label>
            <select
              value={filtroSeveridad}
              onChange={(e) => setFiltroSeveridad(e.target.value as Severidad | 'todos')}
              className="input"
            >
              <option value="todos">Todas</option>
              <option value="alto">Alta</option>
              <option value="medio">Media</option>
              <option value="bajo">Baja</option>
            </select>
          </div>
        </div>
      </Card>

      <AlertTable
        alerts={filtered}
        onChangeEstado={(id, estado) => resolveAlert(id, estado)}
      />
    </div>
  );
}
