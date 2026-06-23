import { useEffect, useRef } from 'react';
import { Sparkles, ShieldAlert } from 'lucide-react';
import type { ChatMessage } from '@/types/chat';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.emisor === 'usuario';
  const isSystem = message.emisor === 'sistema';
  const isRisk = message.riesgoDetectado;

  if (isSystem) {
    return (
      <div className="my-2 flex justify-center animate-fade-up">
        <span
          role="status"
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-800"
        >
          <ShieldAlert size={12} strokeWidth={2} />
          {message.texto}
        </span>
      </div>
    );
  }

  return (
    <div
      className={[
        'flex animate-fade-up',
        isUser ? 'justify-end' : 'justify-start',
      ].join(' ')}
    >
      <div
        className={[
          'group relative max-w-[82%] sm:max-w-[72%] rounded-card px-4 py-3 text-sm leading-relaxed shadow-paper',
          isUser
            ? 'rounded-br-md bg-ink text-paper'
            : isRisk
              ? 'rounded-bl-md border border-risk-high/30 bg-red-50 text-ink'
              : 'rounded-bl-md border border-ink-line/60 bg-surface text-ink',
        ].join(' ')}
      >
        {isRisk && !isUser && (
          <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-eyebrow text-risk-high">
            <ShieldAlert size={11} strokeWidth={2} />
            Alerta generada
          </p>
        )}
        <p className="whitespace-pre-wrap break-words">{message.texto}</p>
        <p
          className={[
            'mt-1.5 font-mono text-[10px] tabular-nums',
            isUser ? 'text-paper/55' : 'text-ink-muted',
          ].join(' ')}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}

export function ChatWindow({
  messages,
  loading,
}: {
  messages: ChatMessage[];
  loading: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages.length, loading]);

  return (
    <div
      ref={ref}
      className="relative flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 bg-grid-soft"
    >
      {messages.length === 0 ? (
        <div className="mx-auto flex h-full max-w-md flex-col items-center justify-center text-center animate-fade-up">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-iris-50 text-iris-700">
            <Sparkles size={22} strokeWidth={1.5} />
          </div>
          <h3 className="mt-4 font-display text-2xl font-medium tracking-tight">
            ¡Hola! Soy TutorIA.
          </h3>
          <p className="mt-2 text-sm text-ink-muted text-balance">
            Cuéntame qué necesitas. Puedo ayudarte con cursos, organización o
            escucharte si te sientes abrumado/a.
          </p>
          <p className="mt-3 text-[11px] text-ink-faint">
            Si detecto algo importante, avisaré a un tutor.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} />
          ))}
        </div>
      )}
      {loading && (
        <div className="mt-3 flex justify-start animate-fade-up">
          <div className="flex items-center gap-1.5 rounded-card rounded-bl-md border border-ink-line/60 bg-surface px-4 py-3 shadow-paper">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted [animation-delay:0ms]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted [animation-delay:300ms]" />
            <span className="ml-2 text-xs text-ink-muted">TutorIA está pensando…</span>
          </div>
        </div>
      )}
    </div>
  );
}
