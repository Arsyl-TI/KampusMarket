// src/navigation/RootNavigator.tsx
import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import LoginScreen from '../screens/LoginScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import TabNavigator from './TabNavigator';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore'; // <-- 1. Import Theme Store

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { isAuthenticated, isLoading, hydrateAuth, hasSeenOnboarding } = useAuthStore();
  const { isDarkMode } = useThemeStore(); // <-- 2. Ambil status tema

  // 3. Konfigurasi Tema Kustom untuk React Navigation
  const MyLightTheme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: '#F9FAFB', card: '#FFFFFF', text: '#111827' },
  };

  const MyDarkTheme = {
    ...DarkTheme,
    colors: { ...DarkTheme.colors, background: '#111827', card: '#1F2937', text: '#F9FAFB' },
  };

  useEffect(() => {
    hydrateAuth();
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: isDarkMode ? '#111827' : '#FFFFFF' }]}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    // 4. Masukkan tema ke dalam NavigationContainer
    <NavigationContainer theme={isDarkMode ? MyDarkTheme : MyLightTheme}>
      {/* 5. Ubah warna Status Bar (Jam/Baterai HP) */}
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkMode ? '#1F2937' : '#FFFFFF'} 
      />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          hasSeenOnboarding ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : (
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          )
        ) : (
          <Stack.Group>
            <Stack.Screen name="MainApp" component={TabNavigator} />
            <Stack.Screen 
              name="OrderHistory" 
              component={OrderHistoryScreen} 
              options={{ 
                headerShown: true, 
                title: 'Riwayat Pesanan',
                headerBackTitle: 'Kembali'
              }} 
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});