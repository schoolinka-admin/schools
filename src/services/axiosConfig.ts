import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v2';

const axiosInstance = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
        "x-schoolinka-client": "www.schoolinka.com"
    },
});

import { useStore } from '@/store/useStore';

// Request interceptor to add the auth token header to every request
axiosInstance.interceptors.request.use(
    (config) => {
        // Check if running in a browser environment
        if (typeof window !== 'undefined') {
            const token = useStore.getState().token;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling common errors (like 401 Unauthorized)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear token and redirect to login if 401 occurs
            if (typeof window !== 'undefined') {
                useStore.getState().logout();
                // Optional: Redirect logic here or handle in the UI
                // window.location.href = '/auth/login';
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
