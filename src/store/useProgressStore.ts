import { create } from 'zustand';
import type { ProgressData } from '@/types/progress';
import { getStudentProgress } from '@/services/progressService';
import { useDocumentStore } from './useDocumentStore';
import { useAlertStore } from './useAlertStore';
import { useMatchingStore } from './useMatchingStore';

interface ProgressState {
  stats: ProgressData | null;
  loading: boolean;
  error: string | null;
  fetchStats: (studentId: string) => Promise<void>;
}

export const useProgressStore = create<ProgressState>((set) => ({
  stats: null,
  loading: false,
  error: null,
  fetchStats: async (studentId) => {
    set({ loading: true, error: null });
    try {
      const docStore = useDocumentStore.getState();
      const allCards = Object.values(docStore.flashcardsByDoc).flat();
      const stats = await getStudentProgress(studentId, {
        documents: docStore.documents,
        flashcards: allCards,
        alerts: useAlertStore.getState().alerts,
        groups: useMatchingStore.getState().myGroups,
      });
      set({ stats, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
}));
