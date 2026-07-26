import axios from 'axios';
import { 
  HealthStatus, 
  LoginResponse, 
  ChatResponse, 
  DocumentListResponse, 
  FeedbackRequest, 
  AnalyticsOverview 
} from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach admin auth token automatically
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('ttd_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const apiService = {
  // System Health
  async getHealthStatus(): Promise<HealthStatus> {
    const res = await apiClient.get<HealthStatus>('/health');
    return res.data;
  },

  // Admin Auth
  async loginAdmin(email: string, password: string): Promise<LoginResponse> {
    const res = await apiClient.post<LoginResponse>('/auth/login', { email, password });
    if (res.data.access_token && typeof window !== 'undefined') {
      localStorage.setItem('ttd_admin_token', res.data.access_token);
      localStorage.setItem('ttd_admin_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  logoutAdmin() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ttd_admin_token');
      localStorage.removeItem('ttd_admin_user');
    }
  },

  // Chat Processing
  async sendChatMessage(message: string, sessionId?: string, history: any[] = []): Promise<ChatResponse> {
    const res = await apiClient.post<ChatResponse>('/chat', {
      message,
      session_id: sessionId,
      history,
    });
    return res.data;
  },

  // Documents Management
  async getDocuments(): Promise<DocumentListResponse> {
    const res = await apiClient.get<DocumentListResponse>('/documents');
    return res.data;
  },

  async uploadDocument(file: File, category: string = 'General'): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);

    const res = await apiClient.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  async deleteDocument(documentId: string): Promise<any> {
    const res = await apiClient.delete(`/documents/${documentId}`);
    return res.data;
  },

  // Devotee Feedback
  async submitFeedback(data: FeedbackRequest): Promise<any> {
    const res = await apiClient.post('/feedback', data);
    return res.data;
  },

  // Admin Analytics
  async getAnalyticsOverview(): Promise<AnalyticsOverview> {
    const res = await apiClient.get<AnalyticsOverview>('/analytics/overview');
    return res.data;
  },
};
