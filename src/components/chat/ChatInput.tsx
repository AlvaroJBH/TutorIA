import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';

const SUGERENCIAS = [
  'Hola',
  '¿Cuál es el horario de tutoría?',
  'Explícame la Ley de Ohm',
  'Estoy muy cansado',
];

export function ChatInput({
  onSend,
  loading,
}: {
  onSend: (texto: string) => Promise<unknown>;
  loading: boolean;
}) {
  const [texto, setTexto] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setTexto('');
    await onSend(t);
  };

  return (
    <form
      onSubmit={submit}
      className="border-t border-ink-100 bg-white p-3 sm:p-4"
    >
      <div className="flex gap-2 mb-2 flex-wrap">
        {SUGERENCIAS.map((s) => (
          <button
            type="button"
            key={s}
            onClick={() => setTexto(s)}
            className="text-xs text-ink-600 hover:text-ink-900 bg-ink-50 hover:bg-ink-100 border border-ink-200 rounded-full px-3 py-1"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un mensaje para TutorIA…"
          className="input"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !texto.trim()}
          className="btn-primary"
        >
          <Send size={16} />
          <span className="hidden sm:inline">Enviar</span>
        </button>
      </div>
    </form>
  );
}
