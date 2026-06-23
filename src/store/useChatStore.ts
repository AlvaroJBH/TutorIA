import { create } from 'zustand';
import type { ChatMessage, Conversation } from '@/types/chat';
import type { RiskAlert } from '@/types/alert';
import { v4 as uuid } from 'uuid';
import { sendMessage as sendMessageService, getConversationHistory } from '@/services/chatService';
import { useAlertStore } from './useAlertStore';
import { useAuthStore } from './useAuthStore';

interface ChatState {
  conversations: Record<string, Conversation>;
  activeConversationId: string | null;
  loading: boolean;
  error: string | null;
  initConversation: (studentId: string) => Promise<void>;
  setActiveConversation: (id: string | null) => void;
  sendMessage: (
    texto: string,
  ) => Promise<{ riesgoDetectado: boolean; alertaGenerada?: RiskAlert }>;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: {},
  activeConversationId: null,
  loading: false,
  error: null,
  initConversation: async (studentId) => {
    const existing = get().conversations[`conv-${studentId}`];
    if (existing) {
      set({ activeConversationId: existing.id });
      return;
    }
    const conv = await getConversationHistory(studentId);
    set((s) => ({
      conversations: { ...s.conversations, [conv.id]: conv },
      activeConversationId: conv.id,
    }));
  },
  setActiveConversation: (id) => set({ activeConversationId: id }),
  sendMessage: async (texto) => {
    const user = useAuthStore.getState().user;
    if (!user) throw new Error('No hay usuario autenticado');
    const convId = get().activeConversationId;
    if (!convId) throw new Error('No hay conversación activa');

    set({ loading: true, error: null });
    const userMsg: ChatMessage = {
      id: `msg-${uuid().slice(0, 8)}`,
      conversationId: convId,
      emisor: 'usuario',
      texto,
      timestamp: new Date().toISOString(),
      riesgoDetectado: false,
    };
    set((s) => ({
      conversations: {
        ...s.conversations,
        [convId]: {
          ...s.conversations[convId],
          mensajes: [...(s.conversations[convId]?.mensajes ?? []), userMsg],
        },
      },
    }));

    try {
      const result = await sendMessageService(convId, texto, user.id, user.nombre);
      set((s) => ({
        conversations: {
          ...s.conversations,
          [convId]: {
            ...s.conversations[convId],
            mensajes: [
              ...(s.conversations[convId]?.mensajes ?? []),
              result.respuestaBot,
            ],
          },
        },
        loading: false,
      }));
      if (result.alertaGenerada) {
        useAlertStore.getState().pushAlert(result.alertaGenerada);
      }
      if (result.respuestaBot.riesgoDetectado) {
        const sysMsg: ChatMessage = {
          id: `msg-${uuid().slice(0, 8)}`,
          conversationId: convId,
          emisor: 'sistema',
          texto: 'Hemos notificado a tutoría sobre tu situación.',
          timestamp: new Date().toISOString(),
          riesgoDetectado: false,
        };
        set((s) => ({
          conversations: {
            ...s.conversations,
            [convId]: {
              ...s.conversations[convId],
              mensajes: [
                ...(s.conversations[convId]?.mensajes ?? []),
                sysMsg,
              ],
            },
          },
        }));
      }
      return {
        riesgoDetectado: result.respuestaBot.riesgoDetectado,
        alertaGenerada: result.alertaGenerada,
      };
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      throw e;
    }
  },
}));
