import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  register: (data: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/auth/change-password', data),
  logout: () => api.post('/auth/logout'),
};

// Student API
export const studentAPI = {
  createProfile: (data: any) => api.post('/student/profile', data),
  updateProfile: (data: any) => api.put('/student/profile', data),
  getProfile: () => api.get('/student/profile'),
  getRecommendations: () => api.get('/student/recommendations'),
  applyForInternship: (internshipId: string, data: any) =>
    api.post(`/student/apply/${internshipId}`, data),
  getApplications: (params?: any) => api.get('/student/applications', { params }),
  withdrawApplication: (applicationId: string) =>
    api.put(`/student/applications/${applicationId}/withdraw`),
  getStatistics: () => api.get('/student/statistics'),
};

// Industry API
export const industryAPI = {
  createProfile: (data: any) => api.post('/industry/profile', data),
  updateProfile: (data: any) => api.put('/industry/profile', data),
  getProfile: () => api.get('/industry/profile'),
  createInternship: (data: any) => api.post('/industry/internship', data),
  updateInternship: (internshipId: string, data: any) =>
    api.put(`/industry/internship/${internshipId}`, data),
  getInternships: (params?: any) => api.get('/industry/internships', { params }),
  getCandidates: (internshipId: string) =>
    api.get(`/industry/candidates/${internshipId}`),
  getApplications: (params?: any) => api.get('/industry/applications', { params }),
  updateApplicationStatus: (applicationId: string, data: any) =>
    api.put(`/industry/applications/${applicationId}/status`, data),
  getStatistics: () => api.get('/industry/statistics'),
};

// Admin API
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getFairnessReport: (params?: any) => api.get('/admin/reports/fairness', { params }),
  exportAllocationData: (params?: any) => api.get('/admin/reports/export', { params }),
  getSystemHealth: () => api.get('/admin/system/health'),
};

// AI API
export const aiAPI = {
  matchmake: (data: { student_id?: string; internship_id?: string }) =>
    api.post('/ai/matchmake', data),
  health: () => api.get('/ai/health'),
};

// Health check
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
