export interface ProgressData {
  documentosProcesados: number;
  flashcardsDominadas: number;
  flashcardsTotal: number;
  alertasPropias: number;
  gruposActivos: number;
  historialSemanal: { semana: string; flashcardsRepasadas: number }[];
}
