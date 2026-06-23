import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ShieldAlert, Filter } from 'lucide-react';
import { AlertTable } from '@/components/alertas/AlertTable';
import type { EstadoAlerta, Severidad } from '@/types/alert';
import { useAlertStore } from '@/store/useAlertStore';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

type EstadoFilter = EstadoAlerta | 'todos';
type SeveridadFilter = Severidad | 'todos';

export function AlertasPage() {
  const alerts = useAlertStore((s) => s.alerts);
  const fetchAlerts = useAlertStore((s) => s.fetchAlerts);
  const resolveAlert = useAlertStore((s) => s.resolveAlert);
  const [filtroEstado, setFiltroEstado] = useState<EstadoFilter>('todos');
  const [filtroSeveridad, setFiltroSeveridad] = useState<SeveridadFilter>('todos');

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  const counts = useMemo(
    () => ({
      todos: alerts.length,
      pendiente: alerts.filter((a) => a.estado === 'pendiente').length,
      en_seguimiento: alerts.filter((a) => a.estado === 'en_seguimiento').length,
      atendida: alerts.filter((a) => a.estado === 'atendida').length,
      alto: alerts.filter((a) => a.severidad === 'alto').length,
      medio: alerts.filter((a) => a.severidad === 'medio').length,
      bajo: alerts.filter((a) => a.severidad === 'bajo').length,
    }),
    [alerts],
  );

  const filtered = useMemo(() => {
    return alerts.filter(
      (a) =>
        (filtroEstado === 'todos' || a.estado === filtroEstado) &&
        (filtroSeveridad === 'todos' || a.severidad === filtroSeveridad),
    );
  }, [alerts, filtroEstado, filtroSeveridad]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bandeja de seguimiento"
        title={
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="text-risk-high" size={26} strokeWidth={1.75} />
            Alertas de riesgo
          </span>
        }
        description="Gestiona las alertas generadas automáticamente por el chat IA."
      />

      <Card padded tone="sunk">
        <div className="flex flex-col gap-5">
          <div>
            <p className="eyebrow mb-2 inline-flex items-center gap-1.5">
              <Filter size={11} /> Estado
            </p>
            <SegmentedControl<EstadoFilter>
              value={filtroEstado}
              onChange={setFiltroEstado}
              aria-label="Filtrar por estado"
              options={[
                { value: 'todos', label: 'Todas', count: counts.todos },
                { value: 'pendiente', label: 'Pendientes', count: counts.pendiente },
                { value: 'en_seguimiento', label: 'En seguimiento', count: counts.en_seguimiento },
                { value: 'atendida', label: 'Atendidas', count: counts.atendida },
              ]}
            />
          </div>
          <div>
            <p className="eyebrow mb-2 inline-flex items-center gap-1.5">
              <ShieldAlert size={11} /> Severidad
            </p>
            <SegmentedControl<SeveridadFilter>
              value={filtroSeveridad}
              onChange={setFiltroSeveridad}
              aria-label="Filtrar por severidad"
              options={[
                { value: 'todos', label: 'Todas', count: counts.alto + counts.medio + counts.bajo },
                { value: 'alto', label: 'Alta', count: counts.alto },
                { value: 'medio', label: 'Media', count: counts.medio },
                { value: 'bajo', label: 'Baja', count: counts.bajo },
              ]}
            />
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
