import { useState } from 'react';
import { DocumentUploader } from '@/components/sintesis/DocumentUploader';
import { DocumentList } from '@/components/sintesis/DocumentList';
import { SummaryView } from '@/components/sintesis/SummaryView';
import { useDocumentStore } from '@/store/useDocumentStore';
import type { DocumentFile } from '@/types/document';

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

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Síntesis y Flashcards</h1>
        <p className="text-sm text-ink-500 mt-1">
          Sube tus materiales de clase y obtén un resumen automático y tarjetas
          de estudio con repetición espaciada.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <DocumentUploader onUpload={handleUpload} loading={loading} />
          <div>
            <h2 className="text-sm font-semibold text-ink-700 mb-3 uppercase tracking-wider">
              Mis documentos
            </h2>
            <DocumentList
              documents={documents}
              summaries={summaries}
              flashcardsByDoc={flashcardsByDoc as Record<string, unknown[]>}
              onGenerateSummary={onGenerateSummary}
              onGenerateFlashcards={onGenerateFlashcards}
              loadingId={loadingId}
            />
          </div>
        </div>
        <div className="lg:col-span-1">
          {activeSummary ? (
            <SummaryView summary={activeSummary} />
          ) : (
            <div className="card-padded text-center">
              <p className="text-sm text-ink-500">
                Selecciona un documento y genera un resumen para visualizarlo aquí.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
