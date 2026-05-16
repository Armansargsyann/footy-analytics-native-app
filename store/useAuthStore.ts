import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  isLoggedIn: boolean;
  userToken: string | null;
  signIn: (token: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      userToken: null,
      signIn: (token) => set({ isLoggedIn: true, userToken: token }),
      signOut: () => set({ isLoggedIn: false, userToken: null }),
    }),
    {
      name: 'lumen-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);