import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import { router } from 'expo-router'; // 1. ԱՎԵԼԱՑՎԵԼ Է ROUTER-Ը
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { useAuthStore } from '../../store/useAuthStore';
import { useUserStore } from '../../store/useUserStore';

interface SignInFormValues {
  email: string;
  password:  string;
}

export default function SignIn() {
  const signIn = useAuthStore((state) => state.signIn);
  const setProfile = useUserStore((state) => state.setProfile);

  const { control, handleSubmit, formState: { errors } } = useForm<SignInFormValues>({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit: SubmitHandler<SignInFormValues> = (data) => {
    signIn();
    setProfile('Alex Morgan', data.email);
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
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Invalid email address'
              }
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder="email"
                placeholderTextColor="rgba(255,255,255,0.25)"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            )}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
        </View>

        <View style={styles.inputWrap}>
          <Text style={styles.label}>PASSWORD</Text>
          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder="••••••••"
                placeholderTextColor="rgba(255,255,255,0.25)"
                secureTextEntry
              />
            )}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
        </View>

        <TouchableOpacity 
          style={styles.btn} 
          onPress={handleSubmit(onSubmit)} 
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>dont have an account? </Text>
        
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

  title: { fontSize: 26, fontWeight: '800', color: '#F0EEFF', textAlign: 'center' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: 8 },

  inputWrap: { gap: 6 },
  label: { fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.4)', letterSpacing: 1 },
  input: {
    height: 52, borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16, color: '#F0EEFF', fontSize: 14,
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239,68,68,0.02)'
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4
  },

  btn: {
    height: 54, borderRadius: 16,
    backgroundColor: '#8B5CF6',
    alignItems: 'center', justifyContent: 'center', marginTop: 8,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 4 },
  footerText: { color: 'rgba(255,255,255,0.35)', fontSize: 13 },
  link: { color: '#A78BFA', fontSize: 13, fontWeight: '600' },
});