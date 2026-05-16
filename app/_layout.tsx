import { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { ThemeProvider, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { useAuthStore } from '../store/useAuthStore';
import { useSettingsStore } from '@/store/useSettings';


export default function RootLayout() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const darkMode = useSettingsStore((state) => state.theme === 'dark');

  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/(tabs)');
    } else {
      router.replace('/auth/sign-in');
    }
  }, [isLoggedIn]);

  return (
    <ThemeProvider value={darkMode ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="auth" />
        
      </Stack>
    </ThemeProvider>
  );
}