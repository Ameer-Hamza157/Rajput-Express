import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach token
API.interceptors.request.use(config => {
  const token = localStorage.getItem('re_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('re_token');
      localStorage.removeItem('re_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register:       d => API.post('/auth/register', d),
  login:          d => API.post('/auth/login', d),
  getMe:          () => API.get('/auth/me'),
  updateProfile:  d => API.put('/auth/updateprofile', d),
  changePassword: d => API.put('/auth/changepassword', d),
};

export const routeAPI = {
  getAll:  p  => API.get('/routes', { params: p }),
  getById: id => API.get(`/routes/${id}`),
  create:  d  => API.post('/routes', d),
  update:  (id, d) => API.put(`/routes/${id}`, d),
  remove:  id => API.delete(`/routes/${id}`),
};

export const seatAPI = {
  getSeatMap:   (routeId, date, departureTime) =>
    API.get('/seats', { params: { routeId, date, departureTime } }),
  reserveSeats: d => API.post('/seats/reserve', d),
};

export const bookingAPI = {
  create:       d  => API.post('/bookings', d),
  getMyBookings:() => API.get('/bookings/my'),
  getById:      id => API.get(`/bookings/${id}`),
  cancel:       (id, reason) => API.put(`/bookings/${id}/cancel`, { reason }),
  getAll:       p  => API.get('/bookings', { params: p }),
};

export const adminAPI = {
  getStats:        () => API.get('/admin/stats'),
  getRevenue:      () => API.get('/admin/revenue'),
  getPopularRoutes:() => API.get('/admin/popular-routes'),
  getAllUsers:      p  => API.get('/users', { params: p }),
};

export const contactAPI = {
  send:  d        => API.post('/contact', d),
  getAll:()       => API.get('/contact'),
  reply: (id, r)  => API.put(`/contact/${id}/reply`, { reply: r }),
};

export default API;
