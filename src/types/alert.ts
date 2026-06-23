export type Severidad = 'bajo' | 'medio' | 'alto';
export type EstadoAlerta = 'pendiente' | 'en_seguimiento' | 'atendida';

export interface RiskAlert {
  id: string;
  studentId: string;
  studentNombre: string;
  mensajeOrigen: string;
  keywordsDetectadas: string[];
  severidad: Severidad;
  estado: EstadoAlerta;
  fecha: string;
}
