import { useState } from 'react';
import { Calendar, Users, Check } from 'lucide-react';
import type { Match } from '@/types/matching';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { useMatchingStore } from '@/store/useMatchingStore';
import { useAuthStore } from '@/store/useAuthStore';

function formatSlot(slot: string) {
  return slot.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function MatchCard({ match }: { match: Match }) {
  const user = useAuthStore((s) => s.user);
  const createGroup = useMatchingStore((s) => s.createGroup);
  const [creating, setCreating] = useState(false);
  const [done, setDone] = useState(false);

  const handleCreate = async () => {
    if (!user) return;
    setCreating(true);
    const horario = match.horariosComunes[0] ?? 'lunes-18-20';
    const tema = match.interesesComunes[0] ?? 'Estudio general';
    const group = await createGroup({
      nombre: `${user.nombre.split(' ')[0]} & ${match.studentNombre.split(' ')[0]}`,
      tema,
      miembrosIds: [user.id, match.studentId],
      horarioAsignado: horario,
    });
    setCreating(false);
    if (group) setDone(true);
  };

  const pct = Math.round(match.score * 100);

  return (
    <Card padded className="transition-all duration-300 hover:shadow-lifted hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar name={match.studentNombre} size="md" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {match.studentNombre}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-ink-faint">
              {match.studentId}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-3xl font-medium tabular-nums text-ink">
            {pct}
            <span className="text-base text-ink-muted">%</span>
          </p>
          <p className="eyebrow">compatibilidad</p>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper-deep">
        <div
          className="h-full rounded-full bg-gradient-to-r from-iris-400 via-iris-500 to-iris-700 transition-all duration-700"
          style={{ width: `${pct}%` }}
          aria-hidden
        />
      </div>

      <dl className="mt-4 space-y-2.5 text-xs">
        <div className="flex items-start gap-2.5">
          <Calendar size={14} className="mt-0.5 text-ink-muted shrink-0" strokeWidth={1.75} />
          <div className="min-w-0">
            <dt className="eyebrow">Horarios en común</dt>
            <dd className="mt-1 flex flex-wrap gap-1">
              {match.horariosComunes.length === 0 ? (
                <span className="text-ink-faint">Sin coincidencias</span>
              ) : (
                match.horariosComunes.map((h) => (
                  <Badge key={h} variant="brand">
                    {formatSlot(h)}
                  </Badge>
                ))
              )}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Users size={14} className="mt-0.5 text-ink-muted shrink-0" strokeWidth={1.75} />
          <div className="min-w-0">
            <dt className="eyebrow">Intereses en común</dt>
            <dd className="mt-1 flex flex-wrap gap-1">
              {match.interesesComunes.length === 0 ? (
                <span className="text-ink-faint">Sin coincidencias</span>
              ) : (
                match.interesesComunes.map((i) => (
                  <Badge key={i} variant="gray">
                    {i}
                  </Badge>
                ))
              )}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant={done ? 'secondary' : 'iris'}
          onClick={handleCreate}
          loading={creating}
          disabled={done}
          leftIcon={done ? <Check size={14} /> : undefined}
        >
          {done ? 'Grupo creado' : 'Formar grupo'}
        </Button>
      </div>
    </Card>
  );
}
