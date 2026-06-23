import { Badge } from '@/components/ui/Badge';
import type { Severidad } from '@/types/alert';

const VARIANT: Record<Severidad, 'high' | 'medium' | 'low'> = {
  alto: 'high',
  medio: 'medium',
  bajo: 'low',
};

const LABEL: Record<Severidad, string> = {
  alto: 'Alta',
  medio: 'Media',
  bajo: 'Baja',
};

export function AlertBadgeSeverity({ severidad }: { severidad: Severidad }) {
  return (
    <Badge variant={VARIANT[severidad]} dot>
      {LABEL[severidad]}
    </Badge>
  );
}
