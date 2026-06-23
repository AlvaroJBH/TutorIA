import { addDays, formatISO } from 'date-fns';
import type { Flashcard, FlashcardEstado } from '@/types/flashcard';

export type Calidad = 0 | 1 | 2 | 3 | 4 | 5;

export interface SM2Result {
  intervalo: number;
  repeticiones: number;
  factorFacilidad: number;
  proximaRevision: string;
  estado: FlashcardEstado;
}

// SM-2 simplificado: ver sección 8 de la spec.
export function applySM2(
  card: Pick<Flashcard, 'intervalo' | 'repeticiones' | 'factorFacilidad'>,
  calidad: Calidad,
): SM2Result {
  let { repeticiones, intervalo, factorFacilidad } = card;

  if (calidad < 3) {
    repeticiones = 0;
    intervalo = 1;
  } else {
    repeticiones += 1;
    if (repeticiones === 1) intervalo = 1;
    else if (repeticiones === 2) intervalo = 6;
    else intervalo = Math.round(intervalo * factorFacilidad);
  }

  factorFacilidad = Math.max(
    1.3,
    factorFacilidad + (0.1 - (5 - calidad) * (0.08 + (5 - calidad) * 0.02)),
  );

  const proximaRevisionDate = addDays(new Date(), intervalo);
  const proximaRevision = formatISO(proximaRevisionDate, { representation: 'date' });

  const estado: FlashcardEstado =
    repeticiones === 0
      ? 'aprendiendo'
      : repeticiones < 3
      ? 'repasando'
      : 'dominado';

  return { intervalo, repeticiones, factorFacilidad, proximaRevision, estado };
}
