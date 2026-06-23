import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { RiskAlert, EstadoAlerta } from '@/types/alert';
import { AlertBadgeSeverity } from './AlertBadgeSeverity';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const ESTADO_LABEL: Record<EstadoAlerta, string> = {
  pendiente: 'Pendiente',
  en_seguimiento: 'En seguimiento',
  atendida: 'Atendida',
};

const ESTADO_VARIANT: Record<EstadoAlerta, 'high' | 'medium' | 'low'> = {
  pendiente: 'high',
  en_seguimiento: 'medium',
  atendida: 'low',
};

export function AlertTable({
  alerts,
  onChangeEstado,
}: {
  alerts: RiskAlert[];
  onChangeEstado: (id: string, estado: EstadoAlerta) => void;
}) {
  if (alerts.length === 0) {
    return (
      <EmptyState
        title="No hay alertas para mostrar"
        description="Ajusta los filtros o espera a que se generen nuevas alertas desde el chat de los estudiantes."
      />
    );
  }
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-ink-600 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Estudiante</th>
              <th className="text-left px-4 py-3 font-semibold">Mensaje</th>
              <th className="text-left px-4 py-3 font-semibold">Severidad</th>
              <th className="text-left px-4 py-3 font-semibold">Estado</th>
              <th className="text-left px-4 py-3 font-semibold">Fecha</th>
              <th className="text-left px-4 py-3 font-semibold">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {alerts.map((a) => (
              <tr key={a.id} className="hover:bg-ink-50/50">
                <td className="px-4 py-3">
                  <p className="font-medium text-ink-900">{a.studentNombre}</p>
                  <p className="text-xs text-ink-500">{a.studentId}</p>
                </td>
                <td className="px-4 py-3 max-w-md">
                  <p className="text-ink-700 line-clamp-2">“{a.mensajeOrigen}”</p>
                  <p className="text-[11px] text-ink-400 mt-1">
                    Keywords: {a.keywordsDetectadas.join(', ') || '—'}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <AlertBadgeSeverity severidad={a.severidad} />
                </td>
                <td className="px-4 py-3">
                  <Badge variant={ESTADO_VARIANT[a.estado]}>
                    {ESTADO_LABEL[a.estado]}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-xs text-ink-500 whitespace-nowrap">
                  {format(parseISO(a.fecha), "d MMM, HH:mm", { locale: es })}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={a.estado}
                    onChange={(e) =>
                      onChangeEstado(a.id, e.target.value as EstadoAlerta)
                    }
                    className="input py-1 text-xs w-40"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="en_seguimiento">En seguimiento</option>
                    <option value="atendida">Atendida</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
