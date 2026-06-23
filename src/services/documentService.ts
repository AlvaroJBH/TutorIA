import { v4 as uuid } from 'uuid';
import { formatISO } from 'date-fns';
import type { DocumentFile, Summary } from '@/types/document';
import type { Flashcard } from '@/types/flashcard';
import { pickTemplate, buildSummaryFromTemplate } from '@/mocks/summaryTemplates.mock';
import { getFlashcardsByCurso } from '@/mocks/flashcardBank.mock';
import { applySM2, type Calidad } from '@/lib/spacedRepetition';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface UploadInput {
  nombre: string;
  tipo: 'pdf' | 'ppt';
  tamanioKB: number;
  cursoAsociado: string;
}

// TODO-INTEGRACION-REAL: este "upload" debe reemplazar la creación local
// por una llamada a AWS S3 / Azure Blob Storage con un pre-signed URL.
export async function uploadDocument(input: UploadInput): Promise<DocumentFile> {
  await wait(1500);
  const doc: DocumentFile = {
    id: `doc-${uuid().slice(0, 8)}`,
    nombre: input.nombre,
    tipo: input.tipo,
    tamanioKB: input.tamanioKB,
    fechaSubida: new Date().toISOString(),
    estado: 'procesando',
    cursoAsociado: input.cursoAsociado,
  };
  // Simula transición a "listo" tras otro breve delay.
  setTimeout(() => {
    doc.estado = 'listo';
  }, 1500);
  return doc;
}

// TODO-INTEGRACION-REAL: esta función debe llamar a un LLM (OpenAI GPT-4o,
// Gemini 1.5 Pro, etc.) para generar el resumen a partir del contenido real
// del PDF/PPT previamente parseado. Aquí seleccionamos una plantilla mock.
export async function generateSummary(
  _documentId: string,
  cursoAsociado: string,
): Promise<Summary> {
  await wait(2000);
  const template = pickTemplate(cursoAsociado);
  return buildSummaryFromTemplate(_documentId, template);
}

// TODO-INTEGRACION-REAL: debe generar flashcards dinámicamente con un LLM
// a partir del contenido del documento. Aquí seleccionamos del banco mock.
export async function generateFlashcards(
  documentId: string,
  cursoAsociado: string,
): Promise<Flashcard[]> {
  await wait(1500);
  const seeds = getFlashcardsByCurso(cursoAsociado, 7);
  const today = formatISO(new Date(), { representation: 'date' });
  return seeds.map((s) => ({
    id: `card-${uuid().slice(0, 8)}`,
    documentId,
    pregunta: s.pregunta,
    respuesta: s.respuesta,
    intervalo: 1,
    repeticiones: 0,
    factorFacilidad: 2.5,
    proximaRevision: today,
    estado: 'nuevo',
  }));
}

export async function reviewFlashcard(
  card: Flashcard,
  calidad: Calidad,
): Promise<Flashcard> {
  await wait(300);
  const result = applySM2(card, calidad);
  return { ...card, ...result };
}
