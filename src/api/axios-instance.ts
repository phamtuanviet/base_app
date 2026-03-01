import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://localhost:8000',
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await SecureStore.getItemAsync('refresh_token');
        // Gọi API refresh token của backend bạn
        const res = await axios.post(`${process.env.EXPO_PUBLIC_API_BASE_URL}/auth/refresh`, { refreshToken });
        
        const newAccessToken = res.data.accessToken;
        await SecureStore.setItemAsync('access_token', newAccessToken);

        // Thử lại request cũ với token mới
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Nếu refresh token cũng hết hạn -> logout luôn
        // Bạn có thể trigger hàm logout từ Zustand ở đây
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;