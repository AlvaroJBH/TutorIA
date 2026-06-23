import { v4 as uuid } from 'uuid';
import type { ChatMessage, Conversation, Emisor } from '@/types/chat';
import type { RiskAlert } from '@/types/alert';
import { normalizeText } from '@/lib/textNormalize';
import { RISK_KEYWORDS } from '@/mocks/riskKeywords.mock';
import { CHATBOT_INTENTS, getIntentByName, type ChatbotIntent } from '@/mocks/chatbotResponses.mock';
import { createAlert } from './alertService';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface SendMessageResult {
  respuestaBot: ChatMessage;
  alertaGenerada?: RiskAlert;
  emisor: Emisor;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function detectRisk(texto: string): { detectado: boolean; keywords: string[]; severidades: ('alto' | 'medio' | 'bajo')[] } {
  const norm = normalizeText(texto);
  const matched = RISK_KEYWORDS.filter((rk) => norm.includes(normalizeText(rk.frase)));
  return {
    detectado: matched.length > 0,
    keywords: matched.map((m) => m.frase),
    severidades: matched.map((m) => m.severidad),
  };
}

function classifyIntent(texto: string): ChatbotIntent['intent'] {
  const norm = normalizeText(texto);
  for (const intent of CHATBOT_INTENTS) {
    if (intent.keywords.length === 0) continue;
    if (intent.keywords.some((k) => norm.includes(normalizeText(k)))) {
      return intent.intent;
    }
  }
  return 'fallback';
}

export async function sendMessage(
  conversationId: string,
  texto: string,
  studentId: string,
  studentNombre: string,
): Promise<SendMessageResult> {
  // TODO-INTEGRACION-REAL: la respuesta del bot debe ser generada por un LLM
  // (OpenAI GPT-4o, Gemini, Claude, etc.) con detección de intención + entity
  // recognition. Aquí simulamos con intents hardcodeados.
  const delay = 800 + Math.floor(Math.random() * 400);
  await wait(delay);

  const userMsg: ChatMessage = {
    id: `msg-${uuid().slice(0, 8)}`,
    conversationId,
    emisor: 'usuario',
    texto,
    timestamp: new Date().toISOString(),
    riesgoDetectado: false,
  };

  const risk = detectRisk(texto);

  // 1) Caso: riesgo detectado
  if (risk.detectado) {
    const maxLevel = risk.severidades.includes('alto')
      ? 'riesgo_alto'
      : risk.severidades.includes('medio')
      ? 'riesgo_medio'
      : 'riesgo_bajo';
    const intent = getIntentByName(maxLevel);
    const respuestaTexto = pickRandom(intent.respuestas);
    const botMsg: ChatMessage = {
      id: `msg-${uuid().slice(0, 8)}`,
      conversationId,
      emisor: 'bot',
      texto: respuestaTexto,
      timestamp: new Date().toISOString(),
      riesgoDetectado: true,
    };

    const alerta = await createAlert({
      studentId,
      studentNombre,
      mensajeOrigen: texto,
      keywordsDetectadas: risk.keywords,
    });

    userMsg.riesgoDetectado = true;
    return { respuestaBot: botMsg, alertaGenerada: alerta, emisor: 'bot' };
  }

  // 2) Intención normal
  const intentName = classifyIntent(texto);
  const intent = getIntentByName(intentName);
  const respuestaTexto = pickRandom(intent.respuestas);
  const botMsg: ChatMessage = {
    id: `msg-${uuid().slice(0, 8)}`,
    conversationId,
    emisor: 'bot',
    texto: respuestaTexto,
    timestamp: new Date().toISOString(),
    riesgoDetectado: false,
  };
  return { respuestaBot: botMsg, emisor: 'bot' };
}

export async function getConversationHistory(
  studentId: string,
): Promise<Conversation> {
  await wait(300);
  return {
    id: `conv-${studentId}`,
    studentId,
    mensajes: [],
  };
}
