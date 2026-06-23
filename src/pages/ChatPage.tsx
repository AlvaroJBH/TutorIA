import { useEffect } from 'react';
import { MessagesSquare } from 'lucide-react';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { ChatInput } from '@/components/chat/ChatInput';
import { useChatStore } from '@/store/useChatStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/Card';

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
    <div className="max-w-3xl mx-auto h-[calc(100vh-9rem)] flex flex-col">
      <div className="mb-4 flex items-center gap-2">
        <div className="w-9 h-9 rounded-lg bg-brand-700 text-white grid place-items-center">
          <MessagesSquare size={18} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-ink-900">Chat con TutorIA</h1>
          <p className="text-xs text-ink-500">
            Disponible 24/7. Si detectamos que lo necesitas, avisaremos a un tutor.
          </p>
        </div>
      </div>
      <Card className="flex-1 flex flex-col overflow-hidden">
        <ChatWindow messages={messages} loading={loading} />
        <ChatInput onSend={sendMessage} loading={loading} />
      </Card>
    </div>
  );
}
