import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { format, parseISO, isBefore } from 'date-fns';
import { es } from 'date-fns/locale';
import { FlashcardView } from '@/components/sintesis/FlashcardView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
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
      <div className="max-w-3xl mx-auto">
        <EmptyState
          title="Documento no encontrado"
          description="Vuelve a la página de síntesis para seleccionar un documento."
          action={
            <Link to="/sintesis" className="btn-primary">
              <ArrowLeft size={14} /> Volver a Síntesis
            </Link>
          }
        />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <EmptyState
          title="Aún no hay flashcards"
          description="Genera flashcards de este documento desde la página de Síntesis."
          action={
            <Link to="/sintesis" className="btn-primary">
              <ArrowLeft size={14} /> Volver a Síntesis
            </Link>
          }
        />
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <Card padded>
          <div className="flex flex-col items-center text-center py-8">
            <div className="w-12 h-12 rounded-full bg-green-50 text-green-700 grid place-items-center">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-lg font-semibold text-ink-900 mt-3">
              ¡No tienes tarjetas pendientes por hoy!
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              Vuelve más tarde para repasar las tarjetas programadas.
            </p>
            <Link to="/sintesis" className="btn-primary mt-4">
              <ArrowLeft size={14} /> Volver a Síntesis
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
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          to="/sintesis"
          className="text-sm text-ink-500 hover:text-ink-700 inline-flex items-center gap-1"
        >
          <ArrowLeft size={14} /> Volver a Síntesis
        </Link>
        <h1 className="text-2xl font-bold text-ink-900 mt-2">
          {doc.nombre}
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          {doc.cursoAsociado} · {due.length} pendiente(s) · {remaining.length} programado(s)
        </p>
      </div>

      <Card padded>
        <FlashcardView
          card={current}
          onReview={onReview}
          index={0}
          total={queue.length}
        />
      </Card>

      <div className="text-xs text-ink-400 text-center">
        Tarjeta generada el {format(parseISO(current.proximaRevision), "d 'de' MMMM", { locale: es })}
      </div>
    </div>
  );
}
