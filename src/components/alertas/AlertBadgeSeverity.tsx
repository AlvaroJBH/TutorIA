import { Badge } from '@/components/ui/Badge';
import type { Severidad } from '@/types/alert';

export function AlertBadgeSeverity({ severidad }: { severidad: Severidad }) {
  if (severidad === 'alto') return <Badge variant="high">Alto</Badge>;
  if (severidad === 'medio') return <Badge variant="medium">Medio</Badge>;
  return <Badge variant="low">Bajo</Badge>;
}
