import { Link } from 'react-router-dom';
import {
  FileText,
  Presentation,
  Sparkles,
  Layers,
  Eye,
  EyeOff,
  BookOpen,
  RefreshCw,
  Calendar,
  Check,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { DocumentFile } from '@/types/document';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

export function DocumentList({
  documents,
  summaries,
  flashcardsByDoc,
  activeDocId,
  onViewSummary,
  onGenerateSummary,
  onGenerateFlashcards,
  loadingId,
}: {
  documents: DocumentFile[];
  summaries: Record<string, unknown>;
  flashcardsByDoc: Record<string, unknown[]>;
  activeDocId: string | null;
  onViewSummary: (doc: DocumentFile) => void;
  onGenerateSummary: (doc: DocumentFile) => void;
  onGenerateFlashcards: (doc: DocumentFile) => void;
  loadingId: string | null;
}) {
  if (documents.length === 0) {
    return (
      <EmptyState
        title="No hay documentos aún"
        description="Sube tu primer PDF o PPT arriba para generar resúmenes y flashcards."
        icon={<FileText size={20} strokeWidth={1.5} />}
      />
    );
  }
  return (
    <ul className="space-y-3">
      {documents.map((d, i) => {
        const summary = summaries[d.id] as
          | { puntosClave?: string[]; fechaGenerado?: string }
          | undefined;
        const hasSummary = !!summary;
        const hasCards = (flashcardsByDoc[d.id] ?? []).length > 0;
        const isLoading = loadingId === d.id;
        const isActive = activeDocId === d.id;
        const Icon = d.tipo === 'pdf' ? FileText : Presentation;
        return (
          <li
            key={d.id}
            className={[
              'paper-card group relative flex flex-col gap-4 p-4 sm:p-5',
              'transition-all duration-300',
              isActive
                ? 'ring-2 ring-iris-500/40 shadow-lifted'
                : 'hover:shadow-lifted hover:-translate-y-0.5',
              'animate-fade-up',
            ].join(' ')}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {isActive && (
              <span
                aria-hidden
                className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-iris-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-eyebrow text-iris-700"
              >
                <Check size={10} strokeWidth={3} />
                Seleccionado
              </span>
            )}

            {/* Row 1: icon + title/meta + actions */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div
                className={[
                  'grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-colors',
                  isActive
                    ? 'bg-iris-50 text-iris-700'
                    : 'bg-paper-deep text-ink-soft group-hover:bg-iris-50 group-hover:text-iris-700',
                ].join(' ')}
                aria-hidden
              >
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-sm font-semibold text-ink"
                  title={d.nombre}
                >
                  {d.nombre}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted">
                  <span className="truncate max-w-[12rem] sm:max-w-none">
                    {d.cursoAsociado}
                  </span>
                  <span className="text-ink-faint" aria-hidden>·</span>
                  <span className="font-mono whitespace-nowrap">
                    {(d.tamanioKB / 1024).toFixed(1)} MB
                  </span>
                  <span className="text-ink-faint" aria-hidden>·</span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">
                    <Calendar size={10} />
                    {format(parseISO(d.fechaSubida), "d MMM yyyy", { locale: es })}
                  </span>
                </p>
              </div>
            </div>

            {/* Row 2: badges + actions (wrap responsively) */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant={d.estado === 'listo' ? 'low' : 'medium'} dot>
                  {d.estado}
                </Badge>
                {hasSummary && (
                  <Badge variant="brand" dot>
                    Resumen
                  </Badge>
                )}
                {hasCards && (
                  <Badge variant="dusk">
                    {flashcardsByDoc[d.id].length} cards
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                {hasSummary ? (
                  <>
                    <Button
                      size="sm"
                      variant={isActive ? 'secondary' : 'iris'}
                      onClick={() => onViewSummary(d)}
                      leftIcon={isActive ? <BookOpen size={13} /> : <Eye size={13} />}
                    >
                      {isActive ? 'Viendo resumen' : 'Ver resumen'}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onGenerateSummary(d)}
                      leftIcon={<RefreshCw size={13} />}
                      loading={isLoading}
                      aria-label="Regenerar resumen"
                    >
                      <span className="hidden sm:inline">Regenerar</span>
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    variant="iris"
                    onClick={() => onGenerateSummary(d)}
                    leftIcon={<Sparkles size={13} />}
                    loading={isLoading}
                  >
                    Generar resumen
                  </Button>
                )}

                {hasCards ? (
                  <>
                    <Link
                      to={`/sintesis/flashcards/${d.id}`}
                      className="contents"
                    >
                      <Button
                        size="sm"
                        variant="primary"
                        leftIcon={<Eye size={13} />}
                      >
                        Estudiar
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onGenerateFlashcards(d)}
                      loading={isLoading}
                      aria-label="Regenerar flashcards"
                    >
                      <span className="hidden sm:inline">Regenerar</span>
                      <RefreshCw size={13} className="sm:hidden" />
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => onGenerateFlashcards(d)}
                    leftIcon={<Layers size={13} />}
                    loading={isLoading}
                  >
                    Generar flashcards
                  </Button>
                )}
              </div>
            </div>

            {hasSummary && summary?.fechaGenerado && !isActive && (
              <p className="-mt-1 flex items-center gap-1.5 text-[11px] text-ink-faint">
                <EyeOff size={10} />
                Pulsa <span className="font-semibold text-ink-muted">"Ver resumen"</span> para mostrarlo en el panel.
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
