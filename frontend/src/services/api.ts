import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Workout, ProgressEntry, Achievement, DashboardStats } from '../types';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: async (email: string, password: string, name: string) => {
    const response = await api.post('/auth/register', { email, password, name });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Profile APIs
export const profileAPI = {
  update: async (data: Partial<User['profile']> & { name?: string }) => {
    const response = await api.put('/profile', data);
    return response.data;
  },
};

// Workout APIs
export const workoutAPI = {
  generate: async (focus_area?: string) => {
    const response = await api.post('/workouts/generate', { focus_area });
    return response.data as Workout;
  },
  getAll: async (limit = 10) => {
    const response = await api.get(`/workouts?limit=${limit}`);
    return response.data as Workout[];
  },
  getToday: async () => {
    const response = await api.get('/workouts/today');
    return response.data as Workout | null;
  },
  complete: async (workoutId: string) => {
    const response = await api.post(`/workouts/${workoutId}/complete`);
    return response.data;
  },
};

// Progress APIs
export const progressAPI = {
  add: async (data: { weight?: number; bmi?: number; body_fat?: number; notes?: string }) => {
    const response = await api.post('/progress', data);
    return response.data as ProgressEntry;
  },
  getAll: async (limit = 30) => {
    const response = await api.get(`/progress?limit=${limit}`);
    return response.data as ProgressEntry[];
  },
  getStats: async () => {
    const response = await api.get('/progress/stats');
    return response.data;
  },
};

// Achievement APIs
export const achievementAPI = {
  getAll: async () => {
    const response = await api.get('/achievements');
    return response.data as Achievement[];
  },
};

// Subscription APIs (Real Stripe)
export const subscriptionAPI = {
  createCheckout: async (plan: string, originUrl: string) => {
    const response = await api.post('/checkout/create', { plan, origin_url: originUrl });
    return response.data as { url: string; session_id: string };
  },
  checkStatus: async (sessionId: string) => {
    const response = await api.get(`/checkout/status/${sessionId}`);
    return response.data;
  },
  getStatus: async () => {
    const response = await api.get('/subscription/status');
    return response.data;
  },
};

// Engagement APIs
export const engagementAPI = {
  getWeeklyChallenges: async () => {
    const response = await api.get('/challenges/weekly');
    return response.data;
  },
  getStats: async () => {
    const response = await api.get('/engagement/stats');
    return response.data;
  },
};

// Notification APIs
export const notificationAPI = {
  registerToken: async (pushToken: string) => {
    const response = await api.post('/notifications/register-token', { push_token: pushToken });
    return response.data;
  },
  getPreferences: async () => {
    const response = await api.get('/notifications/preferences');
    return response.data;
  },
  updatePreferences: async (prefs: any) => {
    const response = await api.put('/notifications/preferences', prefs);
    return response.data;
  },
};

// Smart Scale APIs
export const scaleAPI = {
  saveReading: async (reading: any) => {
    const response = await api.post('/scale/reading', reading);
    return response.data;
  },
  getHistory: async () => {
    const response = await api.get('/scale/history');
    return response.data;
  },
};

// Stats APIs
export const statsAPI = {
  getDashboard: async () => {
    const response = await api.get('/stats/dashboard');
    return response.data as DashboardStats;
  },
};

export default api;
