
import React from 'react';
import type { Profile } from '../types';
import ProfileCard from './ProfileCard';
import { PlusIcon } from './icons/PlusIcon';

interface DashboardProps {
  profiles: Profile[];
  onSelectProfile: (profile: Profile) => void;
  onAddProfile: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ profiles, onSelectProfile, onAddProfile }) => {
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-200">Profiles</h2>
        <button
          onClick={onAddProfile}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-full flex items-center gap-2 transition-colors shadow-lg shadow-cyan-500/20"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Add Profile</span>
        </button>
      </div>
      {profiles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {profiles.map(profile => (
            <ProfileCard key={profile.id} profile={profile} onClick={() => onSelectProfile(profile)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-6 bg-gray-800/50 rounded-lg border border-dashed border-gray-700">
          <h3 className="text-xl font-semibold text-gray-300">No Profiles Yet</h3>
          <p className="text-gray-400 mt-2">Click "Add Profile" to get started and classify someone you know.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
