import { Card } from '@/components/ui/Card';
import type { LucideIcon } from 'lucide-react';

export interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  iconColor = 'text-brand-700',
  iconBg = 'bg-brand-50',
}: StatCardProps) {
  return (
    <Card padded>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-ink-500 uppercase tracking-wider">
            {label}
          </p>
          <p className="text-3xl font-bold text-ink-900 mt-2">{value}</p>
          {hint && <p className="text-xs text-ink-500 mt-1">{hint}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg grid place-items-center ${iconBg} ${iconColor}`}>
          <Icon size={20} />
        </div>
      </div>
    </Card>
  );
}
