
import { useState, useEffect, useCallback } from 'react';
import type { Profile } from '../types';

const PROFILES_STORAGE_KEY = 'personality-insights-profiles';

export function useProfiles() {
  const [profiles, setProfiles] = useState<Profile[]>([]);

  useEffect(() => {
    try {
      const storedProfiles = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (storedProfiles) {
        setProfiles(JSON.parse(storedProfiles));
      }
    } catch (error) {
      console.error("Failed to load profiles from localStorage", error);
    }
  }, []);

  const saveProfiles = useCallback((newProfiles: Profile[]) => {
    try {
      localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(newProfiles));
      setProfiles(newProfiles);
    } catch (error) {
      console.error("Failed to save profiles to localStorage", error);
    }
  }, []);

  const addProfile = useCallback((newProfileData: Omit<Profile, 'id'>) => {
    const newProfile: Profile = {
      ...newProfileData,
      id: new Date().toISOString(),
    };
    saveProfiles([...profiles, newProfile]);
  }, [profiles, saveProfiles]);

  const updateProfile = useCallback((updatedProfile: Profile) => {
    const newProfiles = profiles.map(p => p.id === updatedProfile.id ? updatedProfile : p);
    saveProfiles(newProfiles);
  }, [profiles, saveProfiles]);

  const deleteProfile = useCallback((id: string) => {
    const newProfiles = profiles.filter(p => p.id !== id);
    saveProfiles(newProfiles);
  }, [profiles, saveProfiles]);

  return { profiles, addProfile, updateProfile, deleteProfile };
}
