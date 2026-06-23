import { useState } from 'react';
import type { Flashcard } from '@/types/flashcard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RotateCw, Check } from 'lucide-react';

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
      <div className="flex items-center justify-between text-xs text-ink-500">
        <span>
          Tarjeta {index + 1} de {total}
        </span>
        <Badge variant={card.estado === 'dominado' ? 'low' : card.estado === 'aprendiendo' ? 'medium' : 'gray'}>
          {card.estado}
        </Badge>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="w-full min-h-[260px] card p-6 text-left transition-all hover:shadow-elevated focus:outline-none"
      >
        <div className="flex items-center justify-between text-xs text-ink-500 mb-3">
          <span className="font-semibold uppercase tracking-wider">
            {flipped ? 'Respuesta' : 'Pregunta'}
          </span>
          <span className="inline-flex items-center gap-1">
            <RotateCw size={12} /> Click para girar
          </span>
        </div>
        <p className={`text-base ${flipped ? 'text-ink-800' : 'text-ink-900 font-medium'}`}>
          {flipped ? card.respuesta : card.pregunta}
        </p>
      </button>

      {flipped && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => review(1)}
            className="border-alert-high text-alert-high hover:bg-red-50"
          >
            Otra vez
          </Button>
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => review(2)}
            className="border-amber-500 text-amber-700 hover:bg-amber-50"
          >
            Difícil
          </Button>
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => review(3)}
            className="border-blue-500 text-blue-700 hover:bg-blue-50"
          >
            Bien
          </Button>
          <Button
            disabled={busy}
            onClick={() => review(4)}
            leftIcon={<Check size={14} />}
            className="bg-green-700 hover:bg-green-800 text-white"
          >
            Fácil
          </Button>
        </div>
      )}

      <p className="text-xs text-ink-500 text-center">
        Próxima revisión: <strong>{card.proximaRevision}</strong> · Repeticiones:{' '}
        {card.repeticiones} · Factor: {card.factorFacilidad.toFixed(2)}
      </p>
    </div>
  );
}
