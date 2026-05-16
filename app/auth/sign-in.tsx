import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../../store/useAuthStore';
import { useUserStore } from '../../store/useUserStore';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = useAuthStore((state) => state.signIn);
  const setProfile = useUserStore((state) => state.setProfile);

  const handleSignIn = () => {
    if (!email || !password) return;

    const mockToken = 'mock-jwt-token-xyz-123';
    signIn(mockToken);
    setProfile('Alex Morgan', email);
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inner}>
        <View style={styles.logoWrap}>
          <Text style={styles.logo}>✦</Text>
        </View>

        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to continue your journey</Text>

        <View style={styles.inputWrap}>
          <Text style={styles.label}>EMAIL</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="alex@example.com"
            placeholderTextColor="rgba(255,255,255,0.25)"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputWrap}>
          <Text style={styles.label}>PASSWORD</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor="rgba(255,255,255,0.25)"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleSignIn} activeOpacity={0.85}>
          <Text style={styles.btnText}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/sign-up')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0C0C16' },
  inner: { flex: 1, paddingHorizontal: 24, justifyContent: 'center', gap: 16 },

  logoWrap: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: 'rgba(139,92,246,0.3)',
    alignItems: 'center', justifyContent: 'center',
    alignSelf: 'center', marginBottom: 8,
  },
  logo: { fontSize: 28, color: '#A78BFA' },

  title: {
    fontSize: 26, fontWeight: '800',
    color: '#F0EEFF', textAlign: 'center',
  },
  subtitle: {
    fontSize: 14, color: 'rgba(255,255,255,0.4)',
    textAlign: 'center', marginBottom: 8,
  },

  inputWrap: { gap: 6 },
  label: {
    fontSize: 11, fontWeight: '600',
    color: 'rgba(255,255,255,0.4)', letterSpacing: 1,
  },
  input: {
    height: 52, borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16, color: '#F0EEFF', fontSize: 14,
  },

  btn: {
    height: 54, borderRadius: 16,
    backgroundColor: '#8B5CF6',
    alignItems: 'center', justifyContent: 'center',
    marginTop: 8,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 4 },
  footerText: { color: 'rgba(255,255,255,0.35)', fontSize: 13 },
  link: { color: '#A78BFA', fontSize: 13, fontWeight: '600' },
});