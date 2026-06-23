import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { format, parseISO, isBefore } from 'date-fns';
import { es } from 'date-fns/locale';
import { FlashcardView } from '@/components/sintesis/FlashcardView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useDocumentStore } from '@/store/useDocumentStore';
import type { Flashcard } from '@/types/flashcard';
import type { Calidad } from '@/lib/spacedRepetition';

export function FlashcardsStudyPage() {
  const { documentId } = useParams<{ documentId: string }>();
  const documents = useDocumentStore((s) => s.documents);
  const flashcardsByDoc = useDocumentStore((s) => s.flashcardsByDoc);
  const reviewCard = useDocumentStore((s) => s.reviewCard);

  const doc = documents.find((d) => d.id === documentId);
  const cards: Flashcard[] = useMemo(
    () => (documentId ? flashcardsByDoc[documentId] ?? [] : []),
    [flashcardsByDoc, documentId],
  );

  const today = new Date();
  const due = cards.filter((c) => isBefore(parseISO(c.proximaRevision), today));
  const remaining = cards.filter((c) => !isBefore(parseISO(c.proximaRevision), today));
  const queue = [...due, ...remaining];

  if (!doc) {
    return (
      <div className="mx-auto max-w-3xl">
        <EmptyState
          title="Documento no encontrado"
          description="Vuelve a la página de síntesis para seleccionar un documento."
          action={
            <Link to="/sintesis" className="contents">
              <Button leftIcon={<ArrowLeft size={14} />}>Volver a Síntesis</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <EmptyState
          title="Aún no hay flashcards"
          description="Genera flashcards de este documento desde la página de Síntesis."
          action={
            <Link to="/sintesis" className="contents">
              <Button leftIcon={<ArrowLeft size={14} />}>Volver a Síntesis</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <Card padded>
          <div className="flex flex-col items-center py-8 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-sage-50 text-sage-700">
              <CheckCircle2 size={26} strokeWidth={1.5} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium tracking-tight">
              ¡No tienes tarjetas pendientes!
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Vuelve más tarde para repasar las tarjetas programadas.
            </p>
            <Link to="/sintesis" className="mt-5">
              <Button leftIcon={<ArrowLeft size={14} />}>Volver a Síntesis</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const current = queue[0];

  const onReview = async (calidad: 1 | 2 | 3 | 4) => {
    if (!documentId) return;
    await reviewCard(documentId, current.id, calidad as Calidad);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to="/sintesis"
          className="inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} /> Volver a Síntesis
        </Link>
        <h1 className="mt-3 display-2 text-balance">{doc.nombre}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
          <span>{doc.cursoAsociado}</span>
          <span className="text-ink-faint">·</span>
          <Badge variant="risk">{due.length} pendiente(s)</Badge>
          <Badge variant="dusk">{remaining.length} programado(s)</Badge>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-faint">
            <Clock size={11} />
            {format(parseISO(current.proximaRevision), "d 'de' MMMM", { locale: es })}
          </span>
        </p>
      </div>

      <Card padded reveal>
        <FlashcardView
          card={current}
          onReview={onReview}
          index={0}
          total={queue.length}
        />
      </Card>
    </div>
  );
}
