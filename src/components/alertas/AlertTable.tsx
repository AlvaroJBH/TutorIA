import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { AlertCircle, Clock, CheckCircle2, Search } from 'lucide-react';
import type { RiskAlert, EstadoAlerta } from '@/types/alert';
import { AlertBadgeSeverity } from './AlertBadgeSeverity';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Avatar } from '@/components/ui/Avatar';

const ESTADO_LABEL: Record<EstadoAlerta, string> = {
  pendiente: 'Pendiente',
  en_seguimiento: 'En seguimiento',
  atendida: 'Atendida',
};

const ESTADO_ICON: Record<EstadoAlerta, typeof AlertCircle> = {
  pendiente: AlertCircle,
  en_seguimiento: Clock,
  atendida: CheckCircle2,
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
        icon={<Search size={20} strokeWidth={1.5} />}
      />
    );
  }
  return (
    <div className="paper-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Listado de alertas de riesgo</caption>
          <thead className="bg-paper-deep/60 text-ink-muted">
            <tr>
              <th scope="col" className="px-4 py-3 text-left text-2xs font-semibold uppercase tracking-eyebrow">
                Estudiante
              </th>
              <th scope="col" className="px-4 py-3 text-left text-2xs font-semibold uppercase tracking-eyebrow">
                Mensaje detectado
              </th>
              <th scope="col" className="px-4 py-3 text-left text-2xs font-semibold uppercase tracking-eyebrow">
                Severidad
              </th>
              <th scope="col" className="px-4 py-3 text-left text-2xs font-semibold uppercase tracking-eyebrow">
                Estado
              </th>
              <th scope="col" className="px-4 py-3 text-left text-2xs font-semibold uppercase tracking-eyebrow">
                Fecha
              </th>
              <th scope="col" className="px-4 py-3 text-right text-2xs font-semibold uppercase tracking-eyebrow">
                Acción
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-line/60">
            {alerts.map((a) => {
              const EstadoIcon = ESTADO_ICON[a.estado];
              return (
                <tr
                  key={a.id}
                  className="group transition-colors hover:bg-paper-deep/40"
                >
                  <td className="px-4 py-3 align-top">
                    <div className="flex items-center gap-3">
                      <Avatar name={a.studentNombre} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {a.studentNombre}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-ink-faint">
                          {a.studentId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <p className="line-clamp-2 max-w-md text-sm text-ink">
                      “{a.mensajeOrigen}”
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {a.keywordsDetectadas.length === 0 ? (
                        <span className="text-[10px] text-ink-faint">—</span>
                      ) : (
                        a.keywordsDetectadas.map((k) => (
                          <Badge key={k} variant="outline" className="!normal-case !tracking-normal !text-[10px]">
                            {k}
                          </Badge>
                        ))
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <AlertBadgeSeverity severidad={a.severidad} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <Badge variant={ESTADO_VARIANT[a.estado]} dot>
                      {ESTADO_LABEL[a.estado]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 align-top font-mono text-[11px] text-ink-muted">
                    {format(parseISO(a.fecha), "d MMM · HH:mm", { locale: es })}
                  </td>
                  <td className="px-4 py-3 text-right align-top">
                    <label className="sr-only" htmlFor={`estado-${a.id}`}>
                      Cambiar estado de {a.studentNombre}
                    </label>
                    <div className="relative inline-block">
                      <select
                        id={`estado-${a.id}`}
                        value={a.estado}
                        onChange={(e) =>
                          onChangeEstado(a.id, e.target.value as EstadoAlerta)
                        }
                        className="field-select py-1.5 text-xs"
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="en_seguimiento">En seguimiento</option>
                        <option value="atendida">Atendida</option>
                      </select>
                      <EstadoIcon
                        size={12}
                        className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-muted"
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
