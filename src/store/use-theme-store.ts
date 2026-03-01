import { create } from 'zustand';

type ThemeType = 'light' | 'dark' | 'theme-netflix' | 'theme-forest';

interface ThemeState {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: 'dark', // Mặc định
  setTheme: (theme) => set({ theme }),
}));