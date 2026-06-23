import { useRef, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import { CURSOS_TECNICOS } from '@/mocks/students.mock';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import type { DocumentTipo } from '@/types/document';

function formatKB(kb: number) {
  return kb < 1024 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

export function DocumentUploader({
  onUpload,
  loading,
}: {
  onUpload: (file: {
    nombre: string;
    tipo: DocumentTipo;
    tamanioKB: number;
    cursoAsociado: string;
  }) => Promise<void>;
  loading: boolean;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [curso, setCurso] = useState<string>(CURSOS_TECNICOS[0]);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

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
    if (inputRef.current) inputRef.current.value = '';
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
      className={[
        'paper-card relative overflow-hidden border-2 border-dashed p-6 transition-all duration-300 sm:p-8',
        dragOver
          ? 'border-iris-500 bg-iris-50/40 scale-[1.005]'
          : 'border-ink-line bg-surface',
      ].join(' ')}
    >
      {dragOver && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-soft opacity-50"
        />
      )}

      <div className="relative flex flex-col items-center text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-iris-50 text-iris-700 transition-transform duration-300 group-hover:scale-110">
          <UploadCloud size={22} strokeWidth={1.5} />
        </div>
        <h3 className="mt-4 font-display text-lg font-medium tracking-tight">
          Arrastra tu documento aquí
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Acepta <span className="font-mono">.pdf</span>,{' '}
          <span className="font-mono">.ppt</span> o{' '}
          <span className="font-mono">.pptx</span> (máx. 25 MB simulado)
        </p>
        <label className="mt-4">
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.ppt,.pptx"
            className="sr-only"
            onChange={(e) => handleFiles(e.target.files)}
            aria-label="Seleccionar archivo"
          />
          <span
            className="btn-secondary cursor-pointer"
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
          >
            Seleccionar archivo
          </span>
        </label>
      </div>

      <div className="relative mt-6 grid gap-3 border-t border-ink-line/60 pt-5 sm:grid-cols-[1fr_auto]">
        <Select
          label="Curso asociado"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        >
          {CURSOS_TECNICOS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <div className="flex items-end">
          <Button
            onClick={handleSubmit}
            disabled={!pendingFile}
            loading={loading}
            loadingLabel="Procesando"
            leftIcon={<UploadCloud size={15} />}
            className="w-full sm:w-auto"
          >
            Subir y procesar
          </Button>
        </div>
      </div>

      {pendingFile && (
        <div
          role="status"
          className="relative mt-4 flex items-center gap-3 rounded-lg border border-ink-line/60 bg-paper-sunk px-3 py-2.5 animate-fade-up"
        >
          <div className="grid h-9 w-9 place-items-center rounded-md bg-iris-50 text-iris-700">
            <FileText size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">
              {pendingFile.name}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
              {formatKB(Math.round(pendingFile.size / 1024))} · listo para subir
            </p>
          </div>
          <Badge variant="brand">PDF/PPT</Badge>
          <button
            type="button"
            onClick={() => {
              setPendingFile(null);
              if (inputRef.current) inputRef.current.value = '';
            }}
            className="btn-icon"
            aria-label="Quitar archivo"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {validationError && (
        <p role="alert" className="mt-3 text-xs font-medium text-risk-high">
          {validationError}
        </p>
      )}
    </div>
  );
}
