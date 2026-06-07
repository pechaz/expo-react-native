import { create } from 'zustand';

import type { User } from '@/features/users/types/user';

interface MatchesState {
  topMatches: User[];
  setTopMatches: (matches: User[]) => void;
  clearMatches: () => void;
}

export const useMatchesStore = create<MatchesState>((set) => ({
  topMatches: [],
  setTopMatches: (matches) => set({ topMatches: matches }),
  clearMatches: () => set({ topMatches: [] }),
}));
