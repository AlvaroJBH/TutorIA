import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { TooltipProps } from 'recharts';

interface Datum {
  semana: string;
  flashcardsRepasadas: number;
}

function ChartTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;
  const value = payload[0]?.value ?? 0;
  return (
    <div className="paper-card px-3 py-2 text-xs shadow-lifted">
      <p className="eyebrow">{label}</p>
      <p className="mt-1 font-display text-lg font-semibold text-ink">
        {value}
        <span className="ml-1 text-[11px] font-normal text-ink-muted">tarjetas</span>
      </p>
    </div>
  );
}

export function ProgressChart({ data }: { data: Datum[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="grad-iris" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C2410C" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#C2410C" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 5"
            stroke="#E8E0D2"
            vertical={false}
          />
          <XAxis
            dataKey="semana"
            tick={{ fontSize: 11, fill: '#7C6F64', fontFamily: 'JetBrains Mono' }}
            tickLine={false}
            axisLine={{ stroke: '#E8E0D2' }}
            dy={6}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#7C6F64', fontFamily: 'JetBrains Mono' }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            width={28}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: '#C2410C', strokeWidth: 1, strokeDasharray: '3 3' }}
          />
          <Area
            type="monotone"
            dataKey="flashcardsRepasadas"
            stroke="#1F1B16"
            strokeWidth={2}
            fill="url(#grad-iris)"
            activeDot={{
              r: 5,
              fill: '#C2410C',
              stroke: '#FAF7F2',
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
