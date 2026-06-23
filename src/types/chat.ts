export type Emisor = 'usuario' | 'bot' | 'sistema';

export interface ChatMessage {
  id: string;
  conversationId: string;
  emisor: Emisor;
  texto: string;
  timestamp: string;
  riesgoDetectado: boolean;
}

export interface Conversation {
  id: string;
  studentId: string;
  mensajes: ChatMessage[];
}
