import type { ProgressData } from '@/types/progress';
import type { DocumentFile } from '@/types/document';
import type { Flashcard } from '@/types/flashcard';
import type { RiskAlert } from '@/types/alert';
import type { StudyGroup } from '@/types/matching';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface ProgressSnapshot {
  documents: DocumentFile[];
  flashcards: Flashcard[];
  alerts: RiskAlert[];
  groups: StudyGroup[];
}

const HISTORIAL_BASE: { semana: string; base: number }[] = [
  { semana: 'S-5', base: 8 },
  { semana: 'S-4', base: 12 },
  { semana: 'S-3', base: 9 },
  { semana: 'S-2', base: 15 },
  { semana: 'S-1', base: 18 },
  { semana: 'Actual', base: 22 },
];

// TODO-INTEGRACION-REAL: debe consultar el módulo de analítica del backend
// (PostgreSQL + una API GraphQL/REST) para devolver series temporales reales
// por estudiante. Aquí se calcula desde el estado en memoria.
export async function getStudentProgress(
  _studentId: string,
  snapshot: ProgressSnapshot,
): Promise<ProgressData> {
  await wait(600);

  const documentosProcesados = snapshot.documents.filter((d) => d.estado === 'listo').length;
  const flashcardsTotal = snapshot.flashcards.length;
  const flashcardsDominadas = snapshot.flashcards.filter((f) => f.estado === 'dominado').length;
  const alertasPropias = snapshot.alerts.filter((a) => a.studentId === _studentId).length;
  const gruposActivos = snapshot.groups.length;

  const historialSemanal = HISTORIAL_BASE.map((h, i) => ({
    semana: h.semana,
    flashcardsRepasadas: h.base + (i * Math.max(0, flashcardsTotal - 5)) % 6,
  }));

  return {
    documentosProcesados,
    flashcardsDominadas,
    flashcardsTotal,
    alertasPropias,
    gruposActivos,
    historialSemanal,
  };
}
