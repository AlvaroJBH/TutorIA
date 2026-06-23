import { useState } from 'react';
import { FileText, Sparkles, ArrowUpRight } from 'lucide-react';
import { DocumentUploader } from '@/components/sintesis/DocumentUploader';
import { DocumentList } from '@/components/sintesis/DocumentList';
import { SummaryView } from '@/components/sintesis/SummaryView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { useDocumentStore } from '@/store/useDocumentStore';
import type { DocumentFile } from '@/types/document';
import { PageHeader } from '@/components/ui/PageHeader';

export function SintesisPage() {
  const documents = useDocumentStore((s) => s.documents);
  const summaries = useDocumentStore((s) => s.summaries);
  const flashcardsByDoc = useDocumentStore((s) => s.flashcardsByDoc);
  const loading = useDocumentStore((s) => s.loading);
  const uploadDocument = useDocumentStore((s) => s.uploadDocument);
  const generateSummary = useDocumentStore((s) => s.generateSummary);
  const generateFlashcards = useDocumentStore((s) => s.generateFlashcards);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleUpload = async (file: {
    nombre: string;
    tipo: 'pdf' | 'ppt';
    tamanioKB: number;
    cursoAsociado: string;
  }) => {
    const doc = await uploadDocument(file);
    if (doc) setActiveDocId(doc.id);
  };

  const onViewSummary = (d: DocumentFile) => {
    setActiveDocId(d.id);
    document
      .getElementById('summary-panel')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const onGenerateSummary = async (d: DocumentFile) => {
    setLoadingId(d.id);
    setActiveDocId(d.id);
    await generateSummary(d.id, d.cursoAsociado);
    setLoadingId(null);
  };

  const onGenerateFlashcards = async (d: DocumentFile) => {
    setLoadingId(d.id);
    await generateFlashcards(d.id, d.cursoAsociado);
    setLoadingId(null);
  };

  const activeSummary = activeDocId ? summaries[activeDocId] : null;
  const activeDoc = activeDocId ? documents.find((d) => d.id === activeDocId) : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Estudio asistido"
        title="Síntesis y Flashcards"
        description="Sube tus materiales de clase y obtén un resumen automático y tarjetas de estudio con repetición espaciada."
        actions={
          activeDoc && (
            <Button
              variant="ghost"
              size="sm"
              rightIcon={<ArrowUpRight size={13} />}
              onClick={() => setActiveDocId(null)}
            >
              Limpiar selección
            </Button>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <DocumentUploader onUpload={handleUpload} loading={loading} />
          <section aria-labelledby="docs-heading">
            <h2
              id="docs-heading"
              className="eyebrow mb-3 inline-flex items-center gap-1.5"
            >
              <FileText size={12} /> Mis documentos · {documents.length}
            </h2>
            <DocumentList
              documents={documents}
              summaries={summaries}
              flashcardsByDoc={flashcardsByDoc as Record<string, unknown[]>}
              activeDocId={activeDocId}
              onViewSummary={onViewSummary}
              onGenerateSummary={onGenerateSummary}
              onGenerateFlashcards={onGenerateFlashcards}
              loadingId={loadingId}
            />
          </section>
        </div>

        <aside id="summary-panel" className="lg:col-span-1">
          <div className="sticky top-20">
            {activeSummary ? (
              <SummaryView summary={activeSummary} />
            ) : (
              <EmptyState
                title="Aún no hay resumen"
                description={
                  activeDoc
                    ? `Pulsa "Generar resumen" en ${activeDoc.nombre}.`
                    : 'Selecciona un documento y genera un resumen para visualizarlo aquí.'
                }
                icon={<Sparkles size={20} strokeWidth={1.5} />}
                tone="iris"
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
