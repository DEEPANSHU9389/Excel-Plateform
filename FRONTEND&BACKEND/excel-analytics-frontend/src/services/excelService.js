import api from './apiService';
import { parseFile } from '../utils/fileParser';

export const uploadExcel = async (file, onUploadProgress) => {
  const parsed = await parseFile(file);
  return api.post('/excel/upload', parsed, { onUploadProgress });
};

export const fetchAnalytics = async (params) => {
  const response = await api.get('/excel/analytics', { params });
  return response.data;
};
