import { Link } from 'react-router-dom';
import { FileText, Presentation, Sparkles, Layers, Eye } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { DocumentFile } from '@/types/document';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function DocumentList({
  documents,
  summaries,
  flashcardsByDoc,
  onGenerateSummary,
  onGenerateFlashcards,
  loadingId,
}: {
  documents: DocumentFile[];
  summaries: Record<string, unknown>;
  flashcardsByDoc: Record<string, unknown[]>;
  onGenerateSummary: (doc: DocumentFile) => void;
  onGenerateFlashcards: (doc: DocumentFile) => void;
  loadingId: string | null;
}) {
  if (documents.length === 0) {
    return (
      <div className="card-padded text-center text-sm text-ink-500">
        No hay documentos aún. Sube el primero arriba.
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {documents.map((d) => {
        const hasSummary = !!summaries[d.id];
        const hasCards = (flashcardsByDoc[d.id] ?? []).length > 0;
        const isLoading = loadingId === d.id;
        const Icon = d.tipo === 'pdf' ? FileText : Presentation;
        return (
          <li key={d.id} className="card p-4 flex flex-col md:flex-row md:items-center gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-700 grid place-items-center shrink-0">
                <Icon size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink-900 truncate">
                  {d.nombre}
                </p>
                <p className="text-xs text-ink-500 truncate">
                  {d.cursoAsociado} · {(d.tamanioKB / 1024).toFixed(1)} MB ·{' '}
                  {format(parseISO(d.fechaSubida), "d MMM yyyy", { locale: es })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={d.estado === 'listo' ? 'low' : 'medium'}>
                {d.estado}
              </Badge>
              {hasSummary && <Badge variant="brand">Resumen listo</Badge>}
              {hasCards && <Badge variant="brand">{flashcardsByDoc[d.id].length} cards</Badge>}
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onGenerateSummary(d)}
                leftIcon={<Sparkles size={14} />}
                loading={isLoading}
              >
                {hasSummary ? 'Regenerar resumen' : 'Generar resumen'}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onGenerateFlashcards(d)}
                leftIcon={<Layers size={14} />}
                loading={isLoading}
              >
                {hasCards ? 'Regenerar flashcards' : 'Generar flashcards'}
              </Button>
              {hasCards && (
                <Link to={`/sintesis/flashcards/${d.id}`}>
                  <Button size="sm" leftIcon={<Eye size={14} />}>
                    Estudiar
                  </Button>
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
