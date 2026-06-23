import type { Match, StudentProfile } from '@/types/matching';

export function calculateMatchScore(
  mine: StudentProfile,
  other: StudentProfile,
): { score: number; horariosComunes: string[]; interesesComunes: string[] } {
  const horariosComunes = mine.horariosDisponibles.filter((h) =>
    other.horariosDisponibles.includes(h),
  );
  const interesesComunes = mine.intereses.filter((i) =>
    other.intereses.includes(i),
  );

  const safeHorarios = mine.horariosDisponibles.length || 1;
  const safeIntereses = mine.intereses.length || 1;

  const score =
    (horariosComunes.length / safeHorarios) * 0.6 +
    (interesesComunes.length / safeIntereses) * 0.4;

  return {
    score: Math.min(1, Math.max(0, score)),
    horariosComunes,
    interesesComunes,
  };
}

export function buildMatchFromProfile(
  other: StudentProfile & { nombre: string },
  mine: StudentProfile,
): Match {
  const r = calculateMatchScore(mine, other);
  return {
    studentId: other.studentId,
    studentNombre: other.nombre,
    score: r.score,
    horariosComunes: r.horariosComunes,
    interesesComunes: r.interesesComunes,
  };
}
