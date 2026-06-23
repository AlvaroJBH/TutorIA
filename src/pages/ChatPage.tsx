import { useEffect } from 'react';
import { MessagesSquare, ShieldCheck } from 'lucide-react';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { ChatInput } from '@/components/chat/ChatInput';
import { useChatStore } from '@/store/useChatStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';

export function ChatPage() {
  const user = useAuthStore((s) => s.user);
  const conversations = useChatStore((s) => s.conversations);
  const activeId = useChatStore((s) => s.activeConversationId);
  const loading = useChatStore((s) => s.loading);
  const initConversation = useChatStore((s) => s.initConversation);
  const sendMessage = useChatStore((s) => s.sendMessage);

  useEffect(() => {
    if (user) initConversation(user.id);
  }, [user, initConversation]);

  if (!user) return null;
  const conv = activeId ? conversations[activeId] : undefined;
  const messages = conv?.mensajes ?? [];

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col gap-5">
      <PageHeader
        eyebrow="Asistente"
        title={
          <span className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-paper">
              <MessagesSquare size={18} strokeWidth={1.75} />
            </span>
            Chat con TutorIA
          </span>
        }
        description="Disponible 24/7. Si detectamos que lo necesitas, avisaremos a un tutor."
        actions={
          <Badge variant="sage" dot>
            <ShieldCheck size={11} className="mr-0.5" />
            Confidencial
          </Badge>
        }
      />

      <Card padded={false} className="flex flex-1 flex-col overflow-hidden border-ink-line/60 shadow-paper">
        <ChatWindow messages={messages} loading={loading} />
        <ChatInput onSend={sendMessage} loading={loading} />
      </Card>
    </div>
  );
}
