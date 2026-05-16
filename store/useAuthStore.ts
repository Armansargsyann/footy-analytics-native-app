import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  isLoggedIn: boolean;
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  signIn: () => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      hasHydrated: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),
      signIn: () => set({ isLoggedIn: true }), 
      signOut: () => set({ isLoggedIn: false }),
    }),
    {
      name: 'footy-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);