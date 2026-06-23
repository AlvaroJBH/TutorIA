import { useState } from 'react';
import { Users, Calendar, Plus } from 'lucide-react';
import type { Match } from '@/types/matching';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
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
      nombre: `Grupo ${user.nombre.split(' ')[0]} & ${match.studentNombre.split(' ')[0]}`,
      tema,
      miembrosIds: [user.id, match.studentId],
      horarioAsignado: horario,
    });
    setCreating(false);
    if (group) setDone(true);
  };

  const pct = Math.round(match.score * 100);

  return (
    <Card padded>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink-900">{match.studentNombre}</p>
          <p className="text-xs text-ink-500">{match.studentId}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-brand-700">{pct}%</p>
          <p className="text-[10px] text-ink-500 uppercase tracking-wider">compatibilidad</p>
        </div>
      </div>

      <div className="mt-3 h-2 bg-ink-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-brand-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-4 space-y-2 text-xs text-ink-600">
        <div className="flex items-start gap-2">
          <Calendar size={14} className="mt-0.5 text-ink-400 shrink-0" />
          <div className="flex flex-wrap gap-1">
            {match.horariosComunes.length === 0 ? (
              <span className="text-ink-400">Sin horarios comunes</span>
            ) : (
              match.horariosComunes.map((h) => (
                <Badge key={h} variant="brand">
                  {formatSlot(h)}
                </Badge>
              ))
            )}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Users size={14} className="mt-0.5 text-ink-400 shrink-0" />
          <div className="flex flex-wrap gap-1">
            {match.interesesComunes.length === 0 ? (
              <span className="text-ink-400">Sin intereses comunes</span>
            ) : (
              match.interesesComunes.map((i) => (
                <Badge key={i} variant="gray">
                  {i}
                </Badge>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button
          size="sm"
          onClick={handleCreate}
          loading={creating}
          disabled={done}
          leftIcon={done ? undefined : <Plus size={14} />}
        >
          {done ? 'Grupo creado' : 'Formar grupo'}
        </Button>
      </div>
    </Card>
  );
}
