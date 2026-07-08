// src/store/useAuthStore.ts
import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  user: UserProfile | null;
  login: (token: string, user: UserProfile) => Promise<void>;
  logout: () => Promise<void>;
  hydrateAuth: () => Promise<void>;
  hasSeenOnboarding: boolean;
  completeOnboarding: () => Promise<void>;
}

// Helper untuk kompatibilitas Web dan Mobile (Android/iOS)
const setStorageItem = async (key: string, value: string) => {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

const getStorageItem = async (key: string) => {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  } else {
    return await SecureStore.getItemAsync(key);
  }
};

const deleteStorageItem = async (key: string) => {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: true, 
  token: null,
  user: null,
  hasSeenOnboarding: false,

  completeOnboarding: async () => {
    try {
      await setStorageItem('has_seen_onboarding', 'true');
      set({ hasSeenOnboarding: true });
    } catch (error) {
      console.error('Gagal menyimpan status onboarding:', error);
    }
  },

  login: async (token, user) => {
    try {
      await setStorageItem('user_token', token);
      await setStorageItem('user_profile', JSON.stringify(user));
      set({ isAuthenticated: true, token, user, isLoading: false });
    } catch (error) {
      console.error('Gagal menyimpan sesi login:', error);
    }
  },

  logout: async () => {
    try {
      await deleteStorageItem('user_token');
      await deleteStorageItem('user_profile');
      set({ isAuthenticated: false, token: null, user: null, isLoading: false });
    } catch (error) {
      console.error('Gagal menghapus sesi login:', error);
    }
  },

  hydrateAuth: async () => {
    try {
      const token = await getStorageItem('user_token');
      const userRaw = await getStorageItem('user_profile');
      const seenOnboarding = await getStorageItem('has_seen_onboarding');
      
      const hasSeenOnboarding = seenOnboarding === 'true';

      if (token && userRaw) {
        set({
          isAuthenticated: true,
          token,
          user: JSON.parse(userRaw),
          hasSeenOnboarding,
          isLoading: false,
        });
      } else {
        set({ isAuthenticated: false, token: null, user: null, hasSeenOnboarding, isLoading: false });
      }
    } catch (error) {
      console.error('Gagal memuat sesi login:', error);
      set({ isAuthenticated: false, isLoading: false });
    }
  },
}));