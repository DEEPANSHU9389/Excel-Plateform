import api from './apiService';

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  const { token, user } = response.data;
  localStorage.setItem('authToken', token);
  return user;
};

export const logout = () => {
  localStorage.removeItem('authToken');
};
