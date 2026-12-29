import { create } from 'zustand';
import { api } from '../api/client';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  initialized: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    role: 'customer' | 'provider';
    phone?: string;
    businessName?: string;
  }) => Promise<User>;
  fetchMe: () => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('smartservice_token'),
  loading: false,
  initialized: false,

  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('smartservice_token', data.token);
      set({ user: data.user, token: data.token, loading: false, initialized: true });
      return data.user;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  register: async (payload) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/auth/register', payload);
      localStorage.setItem('smartservice_token', data.token);
      set({ user: data.user, token: data.token, loading: false, initialized: true });
      return data.user;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  fetchMe: async () => {
    const token = localStorage.getItem('smartservice_token');
    if (!token) {
      set({ initialized: true, user: null });
      return;
    }
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.user, initialized: true });
    } catch {
      localStorage.removeItem('smartservice_token');
      set({ user: null, token: null, initialized: true });
    }
  },

  logout: () => {
    localStorage.removeItem('smartservice_token');
    set({ user: null, token: null, initialized: true });
  },

  setUser: (user) => set({ user }),
}));
