import { create } from 'zustand';
import type { Match, StudentProfile, StudyGroup } from '@/types/matching';
import {
  findMatches,
  createStudyGroup,
  getMyGroups,
  type CreateGroupInput,
} from '@/services/matchingService';

interface MatchingState {
  myProfile: StudentProfile | null;
  matches: Match[];
  myGroups: StudyGroup[];
  loading: boolean;
  error: string | null;
  setProfile: (p: StudentProfile) => void;
  fetchMatches: () => Promise<void>;
  createGroup: (input: CreateGroupInput) => Promise<StudyGroup | null>;
  fetchMyGroups: (studentId: string) => Promise<void>;
}

export const useMatchingStore = create<MatchingState>((set, get) => ({
  myProfile: null,
  matches: [],
  myGroups: [],
  loading: false,
  error: null,
  setProfile: (p) => set({ myProfile: p }),
  fetchMatches: async () => {
    const profile = get().myProfile;
    if (!profile) {
      set({ error: 'Define tu perfil antes de buscar compañeros.' });
      return;
    }
    set({ loading: true, error: null });
    try {
      const matches = await findMatches(profile);
      set({ matches, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
  createGroup: async (input) => {
    set({ loading: true, error: null });
    try {
      const group = await createStudyGroup(input);
      set((s) => ({ myGroups: [group, ...s.myGroups], loading: false }));
      return group;
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      return null;
    }
  },
  fetchMyGroups: async (studentId) => {
    try {
      const list = await getMyGroups(studentId);
      set({ myGroups: list });
    } catch (e) {
      set({ error: (e as Error).message });
    }
  },
}));
