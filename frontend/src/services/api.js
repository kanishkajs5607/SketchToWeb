import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
});

export const uploadSketch = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await API.post('/process-sketch', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};