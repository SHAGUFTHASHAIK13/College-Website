import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getDepartments = async (search = '') => {
  const response = await api.get(`/departments/${search ? `?search=${search}` : ''}`);
  return response.data;
};

export const getDepartmentById = async (id) => {
  const response = await api.get(`/departments/${id}/`);
  return response.data;
};

export const getFaculty = async (departmentId = '', search = '') => {
  let url = '/faculty/?';
  if (departmentId) url += `department=${departmentId}&`;
  if (search) url += `search=${encodeURIComponent(search)}`;
  const response = await api.get(url);
  return response.data;
};

export const getAnnouncements = async (isTicker = null) => {
  let url = '/announcements/';
  if (isTicker !== null) url += `?is_ticker=${isTicker}`;
  const response = await api.get(url);
  return response.data;
};

export const getEvents = async (category = '') => {
  let url = '/events/';
  if (category) url += `?category=${category}`;
  const response = await api.get(url);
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

export const trackAdmissionStatus = async (query) => {
  const response = await api.get(`/admissions/track/?query=${encodeURIComponent(query)}`);
  return response.data;
};

export const getGalleryImages = async (category = '') => {
  let url = '/gallery/';
  if (category && category !== 'All') url += `?category=${category}`;
  const response = await api.get(url);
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
