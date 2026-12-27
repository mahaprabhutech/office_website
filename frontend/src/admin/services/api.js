import { createClient } from '@shared/api/createClient';

const api = createClient();

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mahaprabhu_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('mahaprabhu_admin_token');
      localStorage.removeItem('mahaprabhu_admin_user');
      if (location.pathname.startsWith('/admin') && !location.pathname.endsWith('/login'))
        location.replace('/admin/login');
    }
    return Promise.reject(error);
  },
);

export default api;
