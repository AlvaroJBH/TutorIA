import { Users, Calendar } from 'lucide-react';
import type { StudyGroup } from '@/types/matching';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

function formatSlot(slot: string) {
  return slot.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function GroupCard({ group }: { group: StudyGroup }) {
  return (
    <Card padded className="transition-all duration-300 hover:shadow-lifted hover:-translate-y-0.5">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-dusk-50 text-dusk-700">
          <Users size={18} strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-semibold tracking-tight">
            {group.nombre}
          </p>
          <p className="mt-0.5 truncate text-xs text-ink-muted">{group.tema}</p>
        </div>
        <div className="flex -space-x-2 shrink-0">
          {group.miembrosIds.slice(0, 3).map((id, i) => (
            <Avatar
              key={id}
              name={id.replace(/-/g, ' ')}
              size="xs"
              ring
              className="border border-paper"
              // eslint-disable-next-line react/no-array-index-key
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        <Badge variant="dusk" dot>
          <Calendar size={10} className="mr-0.5" />
          {formatSlot(group.horarioAsignado)}
        </Badge>
        <Badge variant="gray">{group.miembrosIds.length} miembros</Badge>
      </div>
    </Card>
  );
}
