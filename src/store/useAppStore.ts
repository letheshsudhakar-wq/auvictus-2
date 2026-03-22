import { create } from 'zustand';
import type { User } from '../types';

interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  isOnboarded: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setOnboarded: (status: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  theme: 'light',
  sidebarCollapsed: false,
  isOnboarded: false, // Default to false to show the onboarding/registration flow initially
  
  setUser: (user) => set({ user }),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    return { theme: newTheme };
  }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setOnboarded: (status) => set({ isOnboarded: status })
}));
