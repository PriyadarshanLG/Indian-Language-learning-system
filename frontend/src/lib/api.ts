/**
 * API Client Configuration
 * Axios instance with interceptors for authentication
 */

import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data: {
    email: string;
    password: string;
    name: string;
    nativeLanguage: string;
  }) => apiClient.post('/auth/register', data),
  
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
};

// User API
export const userApi = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data: any) => apiClient.put('/user/profile', data),
  addLanguage: (language: string) => apiClient.post('/user/languages/add', { language }),
  removeLanguage: (language: string) => apiClient.delete(`/user/languages/${language}`),
};

// Language Content API
export const languageApi = {
  getAll: () => apiClient.get('/languages'),
  getLanguage: (language: string) => apiClient.get(`/languages/${language}`),
  getModule: (language: string, moduleNumber: number) =>
    apiClient.get(`/languages/${language}/module/${moduleNumber}`),
};

// Gemini AI API
export const geminiApi = {
  getFunFact: (language: string) => apiClient.get(`/gemini/fun-fact/${language}`),
  
  getCharacterPractice: (language: string, character: string, count?: number) =>
    apiClient.post('/gemini/character-practice', { language, character, count }),
  
  getRolePlay: (language: string, scenario: string, userLevel?: string) =>
    apiClient.post('/gemini/roleplay', { language, scenario, userLevel }),
  
  getVocabulary: (language: string, topic: string, wordCount?: number) =>
    apiClient.post('/gemini/vocabulary', { language, topic, wordCount }),
  
  buildSentence: (language: string, keywords: string[], userLevel?: string) =>
    apiClient.post('/gemini/sentence-builder', { language, keywords, userLevel }),
  
  correctSentence: (language: string, sentence: string) =>
    apiClient.post('/gemini/correct-sentence', { language, sentence }),
  
  simplifyGrammar: (language: string, grammarTopic: string, currentExplanation: string) =>
    apiClient.post('/gemini/simplify-grammar', { language, grammarTopic, currentExplanation }),
  
  getAdaptiveQuiz: (language: string, topics: string[], difficulty: string, questionCount?: number) =>
    apiClient.post('/gemini/adaptive-quiz', { language, topics, difficulty, questionCount }),
  
  getReadingPassage: (language: string, topic: string, difficulty: string) =>
    apiClient.post('/gemini/reading-passage', { language, topic, difficulty }),
  
  conversation: (
    language: string,
    userMessage: string,
    conversationHistory: Array<{ role: string; message: string }>,
    userLevel?: string
  ) =>
    apiClient.post('/gemini/conversation', { language, userMessage, conversationHistory, userLevel }),

  getDailySentences: (language: string, count?: number) =>
    apiClient.post('/gemini/daily-sentences', { language, count }),
};

// Progress API
export const progressApi = {
  getProgress: (language: string) => apiClient.get(`/progress/${language}`),
  
  updateModule: (language: string, moduleNumber: number, data: any) =>
    apiClient.put(`/progress/${language}/module/${moduleNumber}`, data),
  
  submitQuiz: (language: string, data: {
    moduleNumber: number;
    quizId: string;
    score: number;
    totalQuestions: number;
  }) => apiClient.post(`/progress/${language}/quiz`, data),
  
  recordStudySession: (language: string, studyTimeMinutes: number) =>
    apiClient.post(`/progress/${language}/study-session`, { studyTimeMinutes }),
};
