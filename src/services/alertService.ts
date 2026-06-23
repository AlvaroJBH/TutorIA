import { v4 as uuid } from 'uuid';
import type { RiskAlert, Severidad, EstadoAlerta } from '@/types/alert';
import { RISK_KEYWORDS } from '@/mocks/riskKeywords.mock';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// In-memory store para todo el prototipo. En producción, sustituir por
// llamadas a una API REST + base de datos relacional.
let ALERTS: RiskAlert[] = [];

export interface CreateAlertInput {
  studentId: string;
  studentNombre: string;
  mensajeOrigen: string;
  keywordsDetectadas: string[];
}

function computeSeveridad(levels: ('alto' | 'medio' | 'bajo')[]): Severidad {
  if (levels.includes('alto')) return 'alto';
  if (levels.includes('medio')) return 'medio';
  return 'bajo';
}

// TODO-INTEGRACION-REAL: debe persistir en una base de datos relacional
// (PostgreSQL/MySQL) y opcionalmente notificar vía webhook a un CRM del
// equipo de bienestar.
export async function createAlert(input: CreateAlertInput): Promise<RiskAlert> {
  await wait(500);

  const detectedLevels: Severidad[] = input.keywordsDetectadas
    .map((k) => RISK_KEYWORDS.find((r) => r.frase === k)?.severidad)
    .filter((s): s is Severidad => !!s);
  const finalSeveridad = computeSeveridad(detectedLevels);

  const alert: RiskAlert = {
    id: `alert-${uuid().slice(0, 8)}`,
    studentId: input.studentId,
    studentNombre: input.studentNombre,
    mensajeOrigen: input.mensajeOrigen,
    keywordsDetectadas: input.keywordsDetectadas,
    severidad: finalSeveridad,
    estado: 'pendiente',
    fecha: new Date().toISOString(),
  };
  ALERTS = [alert, ...ALERTS];
  return alert;
}

export async function getAlerts(filtroEstado?: EstadoAlerta): Promise<RiskAlert[]> {
  await wait(400);
  if (filtroEstado) return ALERTS.filter((a) => a.estado === filtroEstado);
  return [...ALERTS];
}

export async function updateAlertStatus(
  alertId: string,
  estado: EstadoAlerta,
): Promise<RiskAlert> {
  await wait(350);
  const idx = ALERTS.findIndex((a) => a.id === alertId);
  if (idx < 0) throw new Error('Alerta no encontrada');
  ALERTS[idx] = { ...ALERTS[idx], estado };
  return ALERTS[idx];
}

// Helper solo para el prototipo: limpia el store (p.ej. tests).
export function _resetAlerts() {
  ALERTS = [];
}
