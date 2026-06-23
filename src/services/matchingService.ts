import { v4 as uuid } from 'uuid';
import type { Match, StudentProfile, StudyGroup } from '@/types/matching';
import { STUDENTS } from '@/mocks/students.mock';
import { buildMatchFromProfile } from '@/lib/matchScore';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

let groups: StudyGroup[] = [];

export async function findMatches(profile: StudentProfile): Promise<Match[]> {
  // TODO-INTEGRACION-REAL: debe llamar a un endpoint de recomendación
  // (p.ej. un modelo de filtrado colaborativo en backend, o AWS Personalize).
  await wait(1500);
  const candidates = STUDENTS
    .filter((s) => s.id !== profile.studentId)
    .map((s) => buildMatchFromProfile(s, profile))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  return candidates;
}

export interface CreateGroupInput {
  nombre: string;
  tema: string;
  miembrosIds: string[];
  horarioAsignado: string;
}

export async function createStudyGroup(input: CreateGroupInput): Promise<StudyGroup> {
  await wait(700);
  const group: StudyGroup = {
    id: `grp-${uuid().slice(0, 8)}`,
    nombre: input.nombre,
    tema: input.tema,
    miembrosIds: input.miembrosIds,
    horarioAsignado: input.horarioAsignado,
  };
  groups = [group, ...groups];
  return group;
}

export async function getMyGroups(studentId: string): Promise<StudyGroup[]> {
  await wait(300);
  return groups.filter((g) => g.miembrosIds.includes(studentId));
}
