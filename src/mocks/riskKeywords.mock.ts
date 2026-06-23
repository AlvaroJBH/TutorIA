import type { Severidad } from '@/types/alert';

export interface RiskKeyword {
  frase: string;
  severidad: Severidad;
}

export const RISK_KEYWORDS: RiskKeyword[] = [
  { frase: 'quiero dejar la carrera', severidad: 'alto' },
  { frase: 'ya no puedo mas', severidad: 'alto' },
  { frase: 'no le veo sentido a seguir', severidad: 'alto' },
  { frase: 'voy a abandonar todo', severidad: 'alto' },
  { frase: 'pienso renunciar', severidad: 'alto' },
  { frase: 'me quiero salir del instituto', severidad: 'alto' },
  { frase: 'no quiero seguir estudiando', severidad: 'alto' },
  { frase: 'me siento atrapado', severidad: 'alto' },

  { frase: 'estoy muy cansado', severidad: 'medio' },
  { frase: 'no rindo en nada', severidad: 'medio' },
  { frase: 'siento que no avanzo', severidad: 'medio' },
  { frase: 'no puedo dormir', severidad: 'medio' },
  { frase: 'me siento solo', severidad: 'medio' },
  { frase: 'no me sale nada bien', severidad: 'medio' },
  { frase: 'estoy desmotivado', severidad: 'medio' },

  { frase: 'estoy estresado', severidad: 'bajo' },
  { frase: 'esta semana fue dura', severidad: 'bajo' },
  { frase: 'tengo mucho trabajo', severidad: 'bajo' },
  { frase: 'me siento agobiado', severidad: 'bajo' },
  { frase: 'estoy preocupado por los examenes', severidad: 'bajo' },
];
