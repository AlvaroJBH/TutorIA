export type FlashcardEstado = 'nuevo' | 'aprendiendo' | 'repasando' | 'dominado';

export interface Flashcard {
  id: string;
  documentId: string;
  pregunta: string;
  respuesta: string;
  intervalo: number;
  repeticiones: number;
  factorFacilidad: number;
  proximaRevision: string;
  estado: FlashcardEstado;
}
