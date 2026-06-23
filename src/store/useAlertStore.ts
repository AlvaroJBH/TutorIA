import { create } from 'zustand';
import type { RiskAlert, EstadoAlerta } from '@/types/alert';
import {
  getAlerts,
  updateAlertStatus,
} from '@/services/alertService';

interface AlertState {
  alerts: RiskAlert[];
  loading: boolean;
  error: string | null;
  fetchAlerts: (filtro?: EstadoAlerta) => Promise<void>;
  pushAlert: (a: RiskAlert) => void;
  resolveAlert: (alertId: string, estado: EstadoAlerta) => Promise<void>;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  loading: false,
  error: null,
  pushAlert: (a) => set((s) => ({ alerts: [a, ...s.alerts] })),
  fetchAlerts: async (filtro) => {
    set({ loading: true, error: null });
    try {
      const list = await getAlerts(filtro);
      set({ alerts: list, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
  resolveAlert: async (alertId, estado) => {
    try {
      const updated = await updateAlertStatus(alertId, estado);
      set((s) => ({
        alerts: s.alerts.map((a) => (a.id === alertId ? updated : a)),
      }));
    } catch (e) {
      set({ error: (e as Error).message });
    }
  },
}));
