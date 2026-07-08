// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Alert 
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';

// 1. Skema Validasi dengan Zod
const loginSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

const registerSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid (contoh: budi@email.com)"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export default function LoginScreen() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  // Ambil fungsi login dari global state Zustand
  const { login } = useAuthStore();
  const { isDarkMode } = useThemeStore();

  const themeColors = {
    bg: isDarkMode ? '#111827' : '#F9FAFB',
    title: isDarkMode ? '#60A5FA' : '#1E3A8A',
    subtitle: isDarkMode ? '#9CA3AF' : '#6B7280',
    footerText: isDarkMode ? '#9CA3AF' : '#6B7280',
    toggleText: isDarkMode ? '#60A5FA' : '#2563EB',
    hintBg: isDarkMode ? '#1F2937' : '#F3F4F6',
    hintTitle: isDarkMode ? '#E5E7EB' : '#374151',
    hintText: isDarkMode ? '#D1D5DB' : '#4B5563',
  };

  // 2. Setup React Hook Form
  const { control, handleSubmit, reset, formState: { errors } } = useForm<any>({
    resolver: zodResolver(isLoginMode ? loginSchema : registerSchema),
    defaultValues: {
      username: '', // Untuk DummyJSON (Misal: emilys)
      name: '',     // Untuk Form Daftar
      email: '',    // Untuk Form Daftar
      password: '', // (Misal: emilyspass)
    }
  });

  // 3. Fungsi Submit Form
  const onSubmit = async (data: any) => {
    setIsLoading(true);

    if (isLoginMode) {
      try {
        // Hit API DummyJSON
        const response = await fetch('https://dummyjson.com/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: data.username,
            password: data.password,
            expiresInMins: 60, // Sesi berlaku 60 menit
          }),
        });

        const result = await response.json();

        if (response.ok) {
          // Ambil accessToken dari DummyJSON (fallback ke result.token jika API berubah lagi)
          const userToken = result.accessToken || result.token || "dummy-token";
          
          // Simpan ke Zustand & Storage
          await login(userToken, result);
        } else {
          Alert.alert("Gagal Login", result.message || "Username atau Password salah.");
        }
      } catch (error) {
        Alert.alert("Error", "Terjadi kesalahan jaringan. Coba lagi.");
      }
    } else {
      // Simulasi Daftar Akun (karena DummyJSON tidak punya endpoint Register)
      Alert.alert(
        "Pendaftaran Berhasil", 
        `Data ${data.name} valid! Silakan login menggunakan akun DummyJSON.`,
        [{ text: "OK", onPress: () => toggleMode() }]
      );
    }
    
    setIsLoading(false);
  };

  // Fungsi untuk beralih antara Login dan Daftar
  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    reset(); // Kosongkan form saat berpindah mode
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: themeColors.bg }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={[styles.title, { color: themeColors.title }]}>KampusMarket 🛒</Text>
          <Text style={[styles.subtitle, { color: themeColors.subtitle }]}>
            {isLoginMode ? 'Masuk untuk mulai berbelanja' : 'Daftar akun baru'}
          </Text>
        </View>

        <View style={styles.formContainer}>
          {/* Form Fields: Dinamis berdasarkan Mode */}
          {!isLoginMode && (
            <>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    label="Nama Lengkap"
                    placeholder="Masukkan nama Anda"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.name?.message as string}
                  />
                )}
              />
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    label="Email"
                    placeholder="mahasiswa@kampus.ac.id"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.email?.message as string}
                  />
                )}
              />
            </>
          )}

          {isLoginMode && (
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <CustomInput
                  label="Username"
                  placeholder="Contoh: emilys"
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.username?.message as string}
                />
              )}
            />
          )}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                label="Password"
                placeholder="Minimal 6 karakter"
                isPassword
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.password?.message as string}
              />
            )}
          />

          <CustomButton 
            title={isLoginMode ? "Masuk Sekarang" : "Daftar Akun"} 
            onPress={handleSubmit(onSubmit)} 
            isLoading={isLoading}
            style={styles.submitBtn}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: themeColors.footerText }]}>
            {isLoginMode ? "Belum punya akun? " : "Sudah punya akun? "}
          </Text>
          <Text style={[styles.toggleText, { color: themeColors.toggleText }]} onPress={toggleMode}>
            {isLoginMode ? "Daftar di sini" : "Masuk di sini"}
          </Text>
        </View>

        {isLoginMode && (
          <View style={[styles.hintContainer, { backgroundColor: themeColors.hintBg }]}>
            <Text style={[styles.hintTitle, { color: themeColors.hintTitle }]}>Akun Testing (DummyJSON):</Text>
            <Text style={[styles.hintText, { color: themeColors.hintText }]}>Username: emilys</Text>
            <Text style={[styles.hintText, { color: themeColors.hintText }]}>Password: emilyspass</Text>
          </View>
        )}

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16 },
  formContainer: { width: '100%' },
  submitBtn: { marginTop: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 14 },
  toggleText: { fontSize: 14, fontWeight: 'bold' },
  hintContainer: { 
    marginTop: 40, 
    padding: 16, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  hintTitle: { fontWeight: 'bold', marginBottom: 4 },
  hintText: { fontSize: 14, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
});