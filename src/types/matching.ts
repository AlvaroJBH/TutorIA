export interface StudentProfile {
  studentId: string;
  ciclo: number;
  horariosDisponibles: string[];
  intereses: string[];
}

export interface Match {
  studentId: string;
  studentNombre: string;
  score: number;
  horariosComunes: string[];
  interesesComunes: string[];
}

export interface StudyGroup {
  id: string;
  nombre: string;
  tema: string;
  miembrosIds: string[];
  horarioAsignado: string;
}
