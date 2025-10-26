
import React, { useState, useCallback } from 'react';
import type { Profile, Advice } from '../types';
import { getAdvice } from '../services/geminiService';
import Chatbot from './Chatbot';
import { PERSONALITY_COLORS, PERSONALITY_TEXT_COLORS, PERSONALITY_DESCRIPTIONS } from '../constants';
import { BackIcon } from './icons/BackIcon';
import { EditIcon } from './icons/EditIcon';
import { DeleteIcon } from './icons/DeleteIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ProfileViewProps {
  profile: Profile;
  onBack: () => void;
  onEdit: (profile: Profile) => void;
  onDelete: (id: string) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, onBack, onEdit, onDelete }) => {
  const [advice, setAdvice] = useState<Advice | null>(null);
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const colorClass = PERSONALITY_COLORS[profile.color];
  const textColorClass = PERSONALITY_TEXT_COLORS[profile.color];
  const personality = PERSONALITY_DESCRIPTIONS[profile.color];

  const handleGetAdvice = useCallback(async () => {
    setIsLoadingAdvice(true);
    setError(null);
    try {
      const result = await getAdvice(profile);
      setAdvice(result);
    } catch (err) {
      console.error(err);
      setError('Failed to get advice. Please try again.');
    } finally {
      setIsLoadingAdvice(false);
    }
  }, [profile]);
  
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the profile for ${profile.name}?`)) {
        onDelete(profile.id);
    }
  }

  const DataField: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div>
      <h4 className="text-sm font-semibold text-gray-400">{label}</h4>
      <p className="text-gray-200 whitespace-pre-wrap">{value}</p>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-start mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
          <BackIcon className="w-5 h-5" />
          <span>Back to Profiles</span>
        </button>
        <div className="flex gap-2">
            <button onClick={() => onEdit(profile)} className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors">
                <EditIcon className="w-5 h-5"/>
            </button>
            <button onClick={handleDelete} className="p-2 rounded-full bg-red-800/50 hover:bg-red-700/50 transition-colors text-red-400">
                <DeleteIcon className="w-5 h-5"/>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile Info & Advice */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Header */}
          <div className={`p-6 rounded-xl bg-gray-800/50 border ${colorClass.replace('bg-', 'border-')}/50`}>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className={`w-16 h-16 rounded-full ${colorClass} flex items-center justify-center text-3xl font-bold text-white`}>
                {profile.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-white">{profile.name}</h2>
                <p className="text-lg text-gray-400">{profile.relation}</p>
                <p className={`mt-2 text-xl font-bold ${textColorClass}`}>{personality.title}</p>
                <p className="text-gray-300">{personality.description}</p>
                <p className="text-sm italic text-gray-500 mt-2">Rationale: {profile.rationale}</p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="p-6 rounded-xl bg-gray-800/50">
            <h3 className="text-xl font-bold mb-4">Profile Details</h3>
            <div className="space-y-4">
              <DataField label="Key Traits" value={profile.traits} />
              <DataField label="Behavior Notes" value={profile.behaviorNotes} />
              <DataField label="Habits" value={profile.habits} />
              <DataField label="Reactions to Events" value={profile.reactions} />
            </div>
          </div>
          
          {/* AI Advice */}
          <div className="p-6 rounded-xl bg-gray-800/50">
            <h3 className="text-xl font-bold mb-4">AI-Powered Advice</h3>
            {!advice && (
              <button onClick={handleGetAdvice} disabled={isLoadingAdvice} className="bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-md transition flex items-center gap-2">
                {isLoadingAdvice ? 'Generating...' : <><SparklesIcon className="w-5 h-5"/> Get Communication Tips</>}
              </button>
            )}
            {isLoadingAdvice && (
                 <div className="flex justify-center items-center p-4">
                    <svg className="animate-spin h-8 w-8 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            {advice && (
              <div className="space-y-4 animate-fade-in">
                <DataField label="Effective Communication" value={advice.communication} />
                <DataField label="Conflict Resolution" value={advice.conflict} />
                <DataField label="Motivation" value={advice.motivation} />
                <DataField label="What to Avoid" value={advice.avoid} />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Chatbot */}
        <div className="lg:col-span-1">
          <Chatbot profile={profile} />
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
