// authService.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = async (username, password) => {
  console.log("Attempting Login to:", `${api.defaults.baseURL}/api/auth/login/`);
  try {
    const response = await api.post('/api/auth/login/', { username, password });
    const { access, refresh } = response.data;
    await AsyncStorage.setItem('accessToken', access);
    await AsyncStorage.setItem('refreshToken', refresh);
    api.defaults.headers.Authorization = `Bearer ${access}`;
    console.log("Login successful, user data:", response.data.user);
    return response.data.user;
  } catch (error) {
    console.error("Login failed:", error);
    
    if (error.response) {
      throw error.response.data;
    }else if (error.request) {
      throw new Error('No response from server. Please check your network connection.');
    } else {
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }
};

export const getUserProfile = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  if (!token) throw new Error('No token found');
  api.defaults.headers.Authorization = `Bearer ${token}`;
  const response = await api.get('/api/auth/profile/');
  return response.data;
};

export const logout = async () => {
  await AsyncStorage.removeItem('accessToken');
  await AsyncStorage.removeItem('refreshToken');
  delete api.defaults.headers.Authorization;
};

// authService.js (add refresh function)
export const refreshToken = async () => {
  const refreshToken = await AsyncStorage.getItem('refreshToken');
  if (!refreshToken) throw new Error('No refresh token found');
  const response = await api.post('/api/auth/token/refresh/', { refresh: refreshToken });
  const { access } = response.data;
  await AsyncStorage.setItem('accessToken', access);
  api.defaults.headers.Authorization = `Bearer ${access}`;
  return access;
};

// Add to api.interceptors.response
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      await refreshToken();
      return api(originalRequest);
    }
    return Promise.reject(error);
  }
);