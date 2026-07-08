// src/store/useThemeStore.ts
import { create } from 'zustand';

interface ThemeState {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  isDarkMode: false, // Default aplikasi adalah terang
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));