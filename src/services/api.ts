import axiosInstance from './axiosConfig';
import { SchoolProfile, AcademicTerm, Teacher, TeacherStatus, TeacherLinkResponse, TeacherResponse, StatsSummary, ActivityTrend, TCATSummary, CourseResponse } from '@/types';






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
            const response = await axiosInstance.post<AuthResponse>('/auth/login', { ...data, profileType: 'school' });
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
        teachers: {
            list: async () => {
                const response = await axiosInstance.get<ApiResponse<TeacherResponse[]>>('/school/teachers');
                const rawTeachers = response.data.data;

                // Map API response to UI Teacher type
                return rawTeachers.map(t => ({
                    id: t.junctionId, // Using junctionId as the main ID for actions
                    name: `${t.first_name} ${t.last_name}`,
                    email: t.email,
                    status: t.status,
                    coursesCount: 0, // Not provided by API yet
                    lastActive: '-', // Not provided by API yet
                    initials: `${t.first_name[0]}${t.last_name[0]}`.toUpperCase()
                }));
            },
            link: async (email: string) => {
                const response = await axiosInstance.post<ApiResponse<TeacherLinkResponse>>('/school/teachers', { email });
                return response.data; // Note: user said response structure is success: true, message: ..., data: {...}. My ApiResponse type handles this.
                // Wait, response.data in axios is the body. The body is the JSON.
                // My ApiResponse has `data: T`.
                // So response.data.data is T.
                return response.data.data;
            },
            updateStatus: async (teacherId: string, status: TeacherStatus) => {
                const response = await axiosInstance.patch<ApiResponse<Teacher>>(`/school/teachers/${teacherId}/status`, { status });
                return response.data.data;
            },
            unlink: async (teacherId: string) => {
                const response = await axiosInstance.delete<ApiResponse<void>>(`/school/teachers/${teacherId}`);
                return response.data.data;
            },
        },
        stats: {
            summary: async () => {
                const response = await axiosInstance.get<ApiResponse<StatsSummary>>('/school/stats/summary');
                return response.data.data;
            },
            activity: async (range: '30days' | 'term' | 'all' = '30days') => {
                const response = await axiosInstance.get<ApiResponse<ActivityTrend>>(`/school/stats/activity?range=${range}`);
                return response.data.data;
            },
        },
        tcat: {
            summary: async () => {
                const response = await axiosInstance.get<ApiResponse<TCATSummary>>('/school/tcat/summary');
                return response.data.data;
            },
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
    courses: {
        list: async (page = 1, limit = 10) => {
            const response = await axiosInstance.get<ApiResponse<CourseResponse>>(`/courses?page=${page}&limit=${limit}`);
            return response.data.data;
        },
        assign: async (data: { courseIds: string[]; teacherIds: string[]; deadline: string; notes?: string }) => {
            const response = await axiosInstance.post<ApiResponse<void>>('/school/courses/assign', data);
            return response.data;
        },
    },
};
