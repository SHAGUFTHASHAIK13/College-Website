import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const extractApiError = (err, fallback = 'Request failed. Please try again.') => {
  const data = err?.response?.data;
  if (!err?.response) {
    return 'Cannot reach the backend server. Please check your connection or confirm the API server is running.';
  }
  if (typeof data === 'string' && data.trim()) return data;
  if (data && typeof data === 'object') {
    if (data.error) return data.error;
    if (data.detail) return data.detail;
    const entries = Object.entries(data);
    if (entries.length > 0) {
      const [field, msgs] = entries[0];
      const msg = Array.isArray(msgs) ? msgs[0] : String(msgs);
      const label = field.replace(/_/g, ' ');
      return `${label}: ${msg}`;
    }
  }
  return fallback;
};

export const getDepartments = async (search = '') => {
  const response = await api.get(`/departments/${search ? `?search=${encodeURIComponent(search)}` : ''}`);
  return response.data;
};

export const getDepartmentById = async (id) => {
  const response = await api.get(`/departments/${id}/`);
  return response.data;
};

export const getFaculty = async (departmentId = '', search = '') => {
  const params = new URLSearchParams();
  if (departmentId) params.set('department', departmentId);
  if (search) params.set('search', search);
  const qs = params.toString();
  const response = await api.get(`/faculty/${qs ? `?${qs}` : ''}`);
  return response.data;
};

export const getAnnouncements = async (isTicker = null) => {
  const qs = isTicker !== null ? `?is_ticker=${encodeURIComponent(isTicker)}` : '';
  const response = await api.get(`/announcements/${qs}`);
  return response.data;
};

export const getEvents = async (category = '') => {
  const qs = category ? `?category=${encodeURIComponent(category)}` : '';
  const response = await api.get(`/events/${qs}`);
  return response.data;
};

export const registerForEvent = async (eventId, data) => {
  const response = await api.post(`/events/${eventId}/register/`, data);
  return response.data;
};

export const submitAdmission = async (formData) => {
  const response = await api.post('/admissions/apply/', formData);
  return response.data;
};

export const trackAdmissionStatus = async (query, email = '') => {
  const params = new URLSearchParams();
  params.set('query', query);
  if (email) params.set('email', email);
  const response = await api.get(`/admissions/track/?${params.toString()}`);
  return response.data;
};

export const getGalleryImages = async (category = '') => {
  const qs = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  const response = await api.get(`/gallery/${qs}`);
  return response.data;
};

export const getPlacements = async () => {
  const response = await api.get('/placements/');
  return response.data;
};

export const submitContact = async (formData) => {
  const response = await api.post('/contact/', formData);
  return response.data;
};

export const getTestimonials = async () => {
  const response = await api.get('/testimonials/');
  return response.data;
};

export const getInstituteStats = async () => {
  const response = await api.get('/stats/');
  return response.data;
};

export default api;
