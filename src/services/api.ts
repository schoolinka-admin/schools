import axiosInstance from './axiosConfig';
import { SchoolProfile, AcademicTerm } from '@/types';


// Auth Types
// Auth Types
interface AuthResponseData {
    token: string;
    user: {
        id: string;
        email: string;
        fullName: string;
        role: string;
        schoolId: string;
    };
    school?: {
        id: string;
        name: string;
        email: string;
        phone: string;
    };
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

interface AuthResponse {
    success: boolean;
    message: string;
    data: AuthResponseData;
}

interface RegisterData {
    name: string;
    schoolName: string;
    adminName: string;
    email: string;
    nationalNumber: string;
    callingCode: string;
    password: string;
    profileType: string;
}

interface LoginData {
    email: string;
    password: string;
}

// API Service
export const api = {
    auth: {
        register: async (data: RegisterData) => {
            const response = await axiosInstance.post<AuthResponse>('/auth/register', data);
            return response.data;
        },
        login: async (data: LoginData) => {
            const response = await axiosInstance.post<AuthResponse>('/auth/login', {...data, profileType: 'school'});
            return response.data;
        },
        me: async () => {
            const response = await axiosInstance.get('/auth/me');
            return response.data;
        },
        forgotPassword: async (email: string) => {
            const response = await axiosInstance.post('/auth/forgot-password', { email });
            return response.data;
        },
    },
    school: {
        getProfile: async () => {
            const response = await axiosInstance.get<ApiResponse<SchoolProfile>>('/school/profile');
            return response.data.data;
        },
        updateProfile: async (data: Partial<SchoolProfile>) => {
            const response = await axiosInstance.put<ApiResponse<SchoolProfile>>('/school/profile', data);
            return response.data.data;
        },
    },
    term: {
        getCurrent: async () => {
            const response = await axiosInstance.get<ApiResponse<AcademicTerm>>('/school/term');
            return response.data.data;
        },
        update: async (data: Partial<AcademicTerm>) => {
            const response = await axiosInstance.put<ApiResponse<AcademicTerm>>('/school/term', data);
            return response.data.data;
        },
    },
};
