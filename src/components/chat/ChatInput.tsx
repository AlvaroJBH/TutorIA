import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const SUGERENCIAS = [
  { label: 'Hola', icon: '👋' },
  { label: '¿Cuál es el horario de tutoría?', icon: '📅' },
  { label: 'Explícame la Ley de Ohm', icon: '⚡' },
  { label: 'Estoy muy cansado', icon: '💙' },
];

export function ChatInput({
  onSend,
  loading,
}: {
  onSend: (texto: string) => Promise<unknown>;
  loading: boolean;
}) {
  const [texto, setTexto] = useState('');
  const taRef = useRef<HTMLTextAreaElement | null>(null);

  const submit = async (e?: FormEvent) => {
    e?.preventDefault();
    const t = texto.trim();
    if (!t || loading) return;
    setTexto('');
    if (taRef.current) taRef.current.style.height = 'auto';
    await onSend(t);
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form
      onSubmit={submit}
      className="border-t border-ink-line/60 bg-surface p-3 sm:p-4"
    >
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        <span className="eyebrow mr-1 inline-flex items-center gap-1">
          <Sparkles size={10} /> Sugerencias
        </span>
        {SUGERENCIAS.map((s) => (
          <button
            type="button"
            key={s.label}
            onClick={() => {
              setTexto(s.label);
              taRef.current?.focus();
            }}
            className="chip"
          >
            <span aria-hidden>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>
      <div className="flex items-end gap-2">
        <label htmlFor="chat-input" className="sr-only">
          Escribe un mensaje
        </label>
        <textarea
          id="chat-input"
          ref={taRef}
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = `${Math.min(160, e.target.scrollHeight)}px`;
          }}
          onKeyDown={onKey}
          placeholder="Escribe un mensaje para TutorIA…"
          className="field-textarea flex-1 max-h-40 resize-none py-3"
          rows={1}
          disabled={loading}
          aria-label="Mensaje para TutorIA"
        />
        <Button
          type="submit"
          disabled={loading || !texto.trim()}
          loading={loading}
          loadingLabel="Enviando"
          leftIcon={<Send size={15} />}
          className="self-stretch sm:self-end"
        >
          <span className="hidden sm:inline">Enviar</span>
        </Button>
      </div>
      <p className="mt-2 text-[10px] text-ink-faint">
        Enter para enviar · Shift+Enter para nueva línea
      </p>
    </form>
  );
}
