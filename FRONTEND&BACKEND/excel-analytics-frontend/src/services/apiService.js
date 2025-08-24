import axios from 'axios';

// base axios instance for all API calls
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// request interceptor to inject auth token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// response interceptor for global error handling
api.interceptors.response.use(
  res => res,
  err => {
    // you could centralize logging here
    return Promise.reject(err);
  }
);

export default api;
