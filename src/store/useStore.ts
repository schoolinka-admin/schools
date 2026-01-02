import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { SchoolProfile, AcademicTerm } from '@/types';

interface AuthState {
    token: string | null;
    user: any | null; // Replace 'any' with specific User type if available
    isAuthenticated: boolean;
    schoolProfile: SchoolProfile | null;
    currentTerm: AcademicTerm | null;

    // Actions
    setAuth: (token: string, user: any, school?: SchoolProfile) => void;
    setSchoolProfile: (school: SchoolProfile) => void;
    setCurrentTerm: (term: AcademicTerm) => void;
    logout: () => void;
}

export const useStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            isAuthenticated: false,
            schoolProfile: null,
            currentTerm: null,

            setAuth: (token, user, school) => set({
                token,
                user,
                isAuthenticated: true,
                schoolProfile: school || null
            }),

            setSchoolProfile: (school) => set({ schoolProfile: school }),

            setCurrentTerm: (term) => set({ currentTerm: term }),

            logout: () => {
                localStorage.removeItem('token');
                set({
                    token: null,
                    user: null,
                    isAuthenticated: false,
                    schoolProfile: null,
                    currentTerm: null
                });
            },
        }),
        {
            name: 'school-storage', // unique name for localStorage key
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                token: state.token,
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                schoolProfile: state.schoolProfile,
                currentTerm: state.currentTerm,
            }),
        }
    )
);
