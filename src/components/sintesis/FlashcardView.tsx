import { useState } from 'react';
import { RotateCw, Check, X, Brain, Repeat } from 'lucide-react';
import type { Flashcard } from '@/types/flashcard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const REVIEW_BUTTONS: Array<{
  calidad: 1 | 2 | 3 | 4;
  label: string;
  hint: string;
  className: string;
  icon: typeof Repeat;
}> = [
  {
    calidad: 1,
    label: 'Otra vez',
    hint: 'No la recordé',
    className:
      'border-risk-high/40 bg-red-50 text-risk-high hover:bg-red-100',
    icon: X,
  },
  {
    calidad: 2,
    label: 'Difícil',
    hint: 'Con mucho esfuerzo',
    className:
      'border-iris-300 bg-iris-50 text-iris-700 hover:bg-iris-100',
    icon: Brain,
  },
  {
    calidad: 3,
    label: 'Bien',
    hint: 'Correcta con algo de duda',
    className:
      'border-dusk-300 bg-dusk-50 text-dusk-700 hover:bg-dusk-100',
    icon: Repeat,
  },
  {
    calidad: 4,
    label: 'Fácil',
    hint: 'La recordé al instante',
    className:
      'border-sage-300 bg-sage-50 text-sage-700 hover:bg-sage-100',
    icon: Check,
  },
];

const ESTADO_VARIANT: Record<
  Flashcard['estado'],
  'low' | 'medium' | 'gray' | 'high'
> = {
  dominado: 'low',
  repasando: 'medium',
  aprendiendo: 'high',
  nuevo: 'gray',
};

export function FlashcardView({
  card,
  onReview,
  index,
  total,
}: {
  card: Flashcard;
  onReview: (calidad: 1 | 2 | 3 | 4) => Promise<void>;
  index: number;
  total: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);

  const review = async (calidad: 1 | 2 | 3 | 4) => {
    setBusy(true);
    try {
      await onReview(calidad);
      setFlipped(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-eyebrow text-ink-muted">
          Tarjeta {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <Badge variant={ESTADO_VARIANT[card.estado]} dot>
          {card.estado}
        </Badge>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        aria-pressed={flipped}
        className={[
          'group relative w-full min-h-[260px] rounded-card border bg-surface p-6 text-left',
          'transition-all duration-300 ease-smooth',
          'hover:shadow-lifted hover:-translate-y-0.5',
          flipped
            ? 'border-ink shadow-lifted'
            : 'border-ink-line/60 shadow-paper',
        ].join(' ')}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="eyebrow">
            {flipped ? 'Respuesta' : 'Pregunta'}
          </span>
          <span
            className={[
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5',
              'text-[10px] font-semibold uppercase tracking-eyebrow',
              'bg-paper-deep text-ink-muted',
              'transition-transform duration-300 group-hover:rotate-180',
            ].join(' ')}
          >
            <RotateCw size={11} strokeWidth={2} />
            Girar
          </span>
        </div>
        <p
          className={[
            'text-balance text-[1.05rem] leading-relaxed',
            flipped ? 'text-ink-soft font-normal' : 'text-ink font-medium',
          ].join(' ')}
        >
          {flipped ? card.respuesta : card.pregunta}
        </p>
        <div
          className="pointer-events-none absolute inset-0 rounded-card bg-grid-soft opacity-0 transition-opacity duration-300 group-hover:opacity-40"
          aria-hidden
        />
      </button>

      {flipped ? (
        <div className="animate-fade-up">
          <p className="eyebrow mb-2 text-center">
            ¿Qué tan bien la recordaste?
          </p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {REVIEW_BUTTONS.map((rb) => {
              const Icon = rb.icon;
              return (
                <button
                  key={rb.calidad}
                  type="button"
                  disabled={busy}
                  onClick={() => review(rb.calidad)}
                  className={[
                    'group flex flex-col items-center gap-1 rounded-lg border bg-surface px-3 py-2.5',
                    'transition-all duration-200',
                    'hover:-translate-y-0.5 hover:shadow-paper',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iris-500/50',
                    'active:scale-[0.98]',
                    'disabled:opacity-50',
                    rb.className,
                  ].join(' ')}
                >
                  <Icon size={15} strokeWidth={1.75} />
                  <span className="text-sm font-semibold">{rb.label}</span>
                  <span className="text-[10px] font-normal opacity-75">
                    {rb.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setFlipped(true)}
            leftIcon={<RotateCw size={13} />}
          >
            Mostrar respuesta
          </Button>
        </div>
      )}

      <dl className="flex items-center justify-center gap-4 border-t border-ink-line/60 pt-4 font-mono text-[11px] text-ink-muted">
        <div className="flex items-center gap-1.5">
          <span className="eyebrow">Próxima</span>
          <span className="font-semibold text-ink">{card.proximaRevision}</span>
        </div>
        <span className="text-ink-faint">·</span>
        <div className="flex items-center gap-1.5">
          <span className="eyebrow">Reps</span>
          <span className="font-semibold text-ink">{card.repeticiones}</span>
        </div>
        <span className="text-ink-faint">·</span>
        <div className="flex items-center gap-1.5">
          <span className="eyebrow">Factor</span>
          <span className="font-semibold text-ink">
            {card.factorFacilidad.toFixed(2)}
          </span>
        </div>
      </dl>
    </div>
  );
}
