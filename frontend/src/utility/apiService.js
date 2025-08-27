// apiService.js
import axios from 'axios';
import { API_URL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to include token in requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const submitApplication = async (data) => {
  try {
    const response = await api.post('/api/applications/submit/', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getApplications = async () => {
  try {
    const response = await api.get('/api/applications/');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Add more endpoints as needed (e.g., farms, insurances)
export const getFarms = async () => {
  try {
    const response = await api.get('/api/farms/');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  };
};