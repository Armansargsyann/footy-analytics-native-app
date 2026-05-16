import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfileState {
  name: string;
  email: string;
  streak: number;
  focusHours: number;
  setProfile: (name: string, email: string) => void;
  updateStreak: (days: number) => void;
  addFocusHours: (hours: number) => void;
}

export const useUserStore = create<UserProfileState>()(
  persist(
    (set) => ({
      name: 'Alex Morgan',
      email: '',
      streak: 14, // Default արժեք, որ Lumen-ի էկրանին միանգամից սիրուն երևա
      focusHours: 3.2,

      setProfile: (name, email) => set({ name, email }),
      updateStreak: (days) => set({ streak: days }),
      addFocusHours: (hours) => set((state) => ({ focusHours: state.focusHours + hours })),
    }),
    {
      name: 'lumen-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);