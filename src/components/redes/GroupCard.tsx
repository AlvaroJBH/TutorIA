import { Users } from 'lucide-react';
import type { StudyGroup } from '@/types/matching';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

function formatSlot(slot: string) {
  return slot.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function GroupCard({ group }: { group: StudyGroup }) {
  return (
    <Card padded>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-violet-50 text-violet-700 grid place-items-center">
          <Users size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-ink-900 truncate">{group.nombre}</p>
          <p className="text-xs text-ink-500 truncate">{group.tema}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <Badge variant="brand">{formatSlot(group.horarioAsignado)}</Badge>
        <Badge variant="gray">{group.miembrosIds.length} miembros</Badge>
      </div>
    </Card>
  );
}
