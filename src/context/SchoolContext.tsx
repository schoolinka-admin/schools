'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '@/services/api';

// Types that mirror our API structure
export interface SchoolProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  logo?: string;
  adminName: string;
}

export interface AcademicTerm {
  id: string;
  name: string;
  year: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface SchoolContextType {
  schoolProfile: SchoolProfile | null;
  currentTerm: AcademicTerm | null;
  isLoading: boolean;
  updateSchoolProfile: (data: Partial<SchoolProfile>) => Promise<void>;
  updateTerm: (data: Partial<AcademicTerm>) => Promise<void>;
  refreshData: () => Promise<void>;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile | null>(null);
  const [currentTerm, setCurrentTerm] = useState<AcademicTerm | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = useCallback(async () => {
    // Only attempt to fetch if we have a token (simple check)
    // The axios interceptor handles injecting it, but we can avoid 401 calls if we check strictly
    // For now, let's try fetching and catch errors.
    try {
      if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
        setIsLoading(false);
        return;
      }

      const [profile, term] = await Promise.allSettled([
        api.school.getProfile(),
        api.term.getCurrent(),
      ]);

      if (profile.status === 'fulfilled') {
        setSchoolProfile(profile.value);
      } else {
        console.error('Failed to fetch school profile:', profile.reason);
      }

      if (term.status === 'fulfilled') {
        setCurrentTerm(term.value);
      } else {
        // It's possible to not have a term yet, so just log warning
        console.warn('Failed to fetch term or none set:', term.reason);
      }
    } catch (error) {
      console.error('Error in refreshData:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial Data Load
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const updateSchoolProfile = async (data: Partial<SchoolProfile>) => {
    setIsLoading(true);
    try {
      const updated = await api.school.updateProfile(data);
      setSchoolProfile(updated);
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateTerm = async (data: Partial<AcademicTerm>) => {
    setIsLoading(true);
    try {
      const updated = await api.term.update(data);
      setCurrentTerm(updated);
    } catch (error) {
      console.error('Failed to update term:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SchoolContext.Provider
      value={{
        schoolProfile,
        currentTerm,
        isLoading,
        updateSchoolProfile,
        updateTerm,
        refreshData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const context = useContext(SchoolContext);
  if (context === undefined) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
}
