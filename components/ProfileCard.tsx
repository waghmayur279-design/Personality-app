
import React from 'react';
import type { Profile } from '../types';
import { PERSONALITY_COLORS, PERSONALITY_DESCRIPTIONS, PERSONALITY_TEXT_COLORS } from '../constants';

interface ProfileCardProps {
  profile: Profile;
  onClick: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onClick }) => {
  const colorClass = PERSONALITY_COLORS[profile.color];
  const textColorClass = PERSONALITY_TEXT_COLORS[profile.color];
  const personality = PERSONALITY_DESCRIPTIONS[profile.color];

  return (
    <button
      onClick={onClick}
      className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300 text-left w-full h-full flex flex-col"
    >
      <div className={`h-2 ${colorClass}`}></div>
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-100">{profile.name}</h3>
        <p className="text-sm text-gray-400 mb-2">{profile.relation}</p>
        <div className="mt-2 mb-4">
          <span className={`font-bold ${textColorClass}`}>{personality.title}</span>
          <p className="text-gray-400 text-xs mt-1">{profile.rationale}</p>
        </div>
        <div className="mt-auto pt-2">
            <span className="text-cyan-400 text-sm font-semibold">View Details &rarr;</span>
        </div>
      </div>
    </button>
  );
};

export default ProfileCard;
