import { v4 as uuid } from 'uuid';
import type { User } from '@/types/user';
import { STUDENTS, TUTORS } from '@/mocks/students.mock';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// TODO-INTEGRACION-REAL: este servicio debe ser reemplazado por una
// integración real con un IdP (Auth0, Firebase Auth, AWS Cognito) y un
// endpoint que valide credenciales contra la base de datos del IESTP.
export async function login(email: string): Promise<User> {
  await wait(800);
  const all: User[] = [...STUDENTS, ...TUTORS];
  const found = all.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (found) return found;
  // Fallback de prototipo: usuario genérico.
  return {
    id: `usr-${uuid().slice(0, 8)}`,
    nombre: email.split('@')[0] || 'Usuario Demo',
    email,
    role: 'estudiante',
    ciclo: 3,
  };
}
