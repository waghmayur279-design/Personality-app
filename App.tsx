
import React, { useState, useCallback, useMemo } from 'react';
import { useProfiles } from './hooks/useProfiles';
import type { Profile } from './types';
import Dashboard from './components/Dashboard';
import ProfileForm from './components/ProfileForm';
import ProfileView from './components/ProfileView';
import Header from './components/Header';
import { classifyPersonality } from './services/geminiService';

export default function App() {
  const { profiles, addProfile, updateProfile, deleteProfile } = useProfiles();
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectProfile = useCallback((profile: Profile) => {
    setSelectedProfile(profile);
    setCurrentView('profile');
  }, []);

  const handleEditProfile = useCallback((profile: Profile) => {
    setEditingProfile(profile);
    setCurrentView('form');
  }, []);

  const handleAddProfileClick = useCallback(() => {
    setEditingProfile(null);
    setCurrentView('form');
  }, []);

  const handleBack = useCallback(() => {
    setCurrentView('dashboard');
    setSelectedProfile(null);
    setEditingProfile(null);
    setError(null);
  }, []);

  const handleSaveProfile = async (profileData: Omit<Profile, 'id' | 'color' | 'rationale'>, id?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const classification = await classifyPersonality(profileData);
      const fullProfile: Omit<Profile, 'id'> = {
        ...profileData,
        ...classification
      };

      if (id) {
        updateProfile({ ...fullProfile, id });
      } else {
        addProfile(fullProfile);
      }
      
      setCurrentView('dashboard');
    } catch (err) {
      console.error(err);
      setError('Failed to classify personality. Please check your API key and try again.');
      // Keep user on the form to retry
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDeleteProfile = useCallback((id: string) => {
    deleteProfile(id);
    handleBack();
  }, [deleteProfile, handleBack]);

  const viewContent = useMemo(() => {
    switch (currentView) {
      case 'form':
        return (
          <ProfileForm
            onSave={handleSaveProfile}
            onCancel={handleBack}
            existingProfile={editingProfile}
            isLoading={isLoading}
            error={error}
          />
        );
      case 'profile':
        if (selectedProfile) {
          return (
            <ProfileView
              profile={selectedProfile}
              onBack={handleBack}
              onEdit={handleEditProfile}
              onDelete={handleDeleteProfile}
            />
          );
        }
        return null;
      case 'dashboard':
      default:
        return (
          <Dashboard
            profiles={profiles}
            onSelectProfile={handleSelectProfile}
            onAddProfile={handleAddProfileClick}
          />
        );
    }
  }, [currentView, profiles, selectedProfile, editingProfile, isLoading, error, handleSaveProfile, handleBack, handleSelectProfile, handleAddProfileClick, handleEditProfile, handleDeleteProfile]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header onHomeClick={handleBack} />
      <main className="container mx-auto p-4 md:p-6">
        {viewContent}
      </main>
    </div>
  );
}
