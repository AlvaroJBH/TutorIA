import { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { CURSOS_TECNICOS } from '@/mocks/students.mock';
import { Button } from '@/components/ui/Button';
import type { DocumentTipo } from '@/types/document';

export function DocumentUploader({
  onUpload,
  loading,
}: {
  onUpload: (file: { nombre: string; tipo: DocumentTipo; tamanioKB: number; cursoAsociado: string }) => Promise<void>;
  loading: boolean;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [curso, setCurso] = useState<string>(CURSOS_TECNICOS[0]);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const f = files[0];
    const ext = f.name.toLowerCase().split('.').pop() ?? '';
    if (!['pdf', 'ppt', 'pptx'].includes(ext)) {
      setValidationError('Solo se aceptan archivos .pdf, .ppt o .pptx');
      setPendingFile(null);
      return;
    }
    setValidationError(null);
    setPendingFile(f);
  };

  const handleSubmit = async () => {
    if (!pendingFile) return;
    const ext = pendingFile.name.toLowerCase().split('.').pop() ?? '';
    const tipo: DocumentTipo = ext === 'pdf' ? 'pdf' : 'ppt';
    await onUpload({
      nombre: pendingFile.name,
      tipo,
      tamanioKB: Math.round(pendingFile.size / 1024),
      cursoAsociado: curso,
    });
    setPendingFile(null);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`card-padded border-2 border-dashed transition-colors ${
        dragOver ? 'border-brand-500 bg-brand-50' : 'border-ink-200'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-700 grid place-items-center">
          <UploadCloud size={22} />
        </div>
        <h3 className="text-sm font-semibold text-ink-800 mt-3">
          Arrastra tu documento aquí
        </h3>
        <p className="text-xs text-ink-500 mt-1">
          Acepta .pdf, .ppt o .pptx (máx. 25 MB simulado)
        </p>
        <label className="mt-3">
          <input
            type="file"
            accept=".pdf,.ppt,.pptx"
            className="sr-only"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <span className="btn-secondary cursor-pointer">
            Seleccionar archivo
          </span>
        </label>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <div>
          <label className="label">Curso asociado</label>
          <select
            className="input"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
          >
            {CURSOS_TECNICOS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <Button
            onClick={handleSubmit}
            disabled={!pendingFile}
            loading={loading}
            className="w-full"
          >
            Subir y procesar
          </Button>
        </div>
      </div>

      {pendingFile && (
        <p className="text-xs text-ink-600 mt-3">
          📎 <strong>{pendingFile.name}</strong> listo para subir.
        </p>
      )}
      {validationError && (
        <p className="text-xs text-alert-high mt-3">{validationError}</p>
      )}
    </div>
  );
}
