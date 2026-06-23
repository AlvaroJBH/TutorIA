export type Role = 'estudiante' | 'tutor';

export interface User {
  id: string;
  nombre: string;
  email: string;
  role: Role;
  ciclo?: number;
  avatarUrl?: string;
}
