import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/types/chat';

export function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.emisor === 'usuario';
  const isSystem = message.emisor === 'sistema';
  if (isSystem) {
    return (
      <div className="flex justify-center">
        <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
          {message.texto}
        </span>
      </div>
    );
  }
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
          isUser
            ? 'bg-brand-700 text-white rounded-br-sm'
            : 'bg-white border border-ink-200 text-ink-800 rounded-bl-sm'
        }`}
      >
        {message.texto}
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
      className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 bg-ink-50 scrollbar-thin"
    >
      {messages.length === 0 && (
        <div className="text-center text-sm text-ink-500 py-12">
          <p className="text-base">👋 ¡Hola! Soy TutorIA.</p>
          <p className="mt-1">
            Cuéntame qué necesitas. Puedo ayudarte con cursos, organización o
            escucharte si te sientes abrumado/a.
          </p>
        </div>
      )}
      {messages.map((m) => (
        <ChatBubble key={m.id} message={m} />
      ))}
      {loading && (
        <div className="flex justify-start">
          <div className="bg-white border border-ink-200 rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-sm inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-ink-400 rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 bg-ink-400 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 bg-ink-400 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      )}
    </div>
  );
}
