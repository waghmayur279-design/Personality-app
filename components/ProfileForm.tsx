
import React, { useState, useEffect } from 'react';
import type { Profile } from '../types';

interface ProfileFormProps {
  onSave: (profileData: Omit<Profile, 'id' | 'color' | 'rationale'>, id?: string) => void;
  onCancel: () => void;
  existingProfile?: Profile | null;
  isLoading: boolean;
  error: string | null;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onSave, onCancel, existingProfile, isLoading, error }) => {
  const [formData, setFormData] = useState({
    name: '',
    relation: '',
    traits: '',
    behaviorNotes: '',
    habits: '',
    reactions: '',
  });

  useEffect(() => {
    if (existingProfile) {
      setFormData({
        name: existingProfile.name,
        relation: existingProfile.relation,
        traits: existingProfile.traits,
        behaviorNotes: existingProfile.behaviorNotes,
        habits: existingProfile.habits,
        reactions: existingProfile.reactions,
      });
    }
  }, [existingProfile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.relation && formData.traits) {
      onSave(formData, existingProfile?.id);
    } else {
      alert("Please fill in at least Name, Relation, and Traits.");
    }
  };

  const InputField: React.FC<{ name: keyof typeof formData, label: string, placeholder: string, isTextArea?: boolean }> = ({ name, label, placeholder, isTextArea = false }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          rows={4}
          className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          required={name === 'traits'}
        />
      ) : (
        <input
          type="text"
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          required={name === 'name' || name === 'relation'}
        />
      )}
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-200 mb-6">{existingProfile ? 'Edit Profile' : 'Create New Profile'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6 bg-gray-800/50 p-6 rounded-lg border border-gray-700">
        <InputField name="name" label="Name" placeholder="e.g., Jane Doe" />
        <InputField name="relation" label="Relation" placeholder="e.g., Colleague, Sibling" />
        <InputField name="traits" label="Key Traits (Required)" placeholder="e.g., Ambitious, impatient, detail-oriented" isTextArea />
        <InputField name="behaviorNotes" label="Behavior Notes" placeholder="e.g., Tends to take charge in meetings" isTextArea />
        <InputField name="habits" label="Habits" placeholder="e.g., Arrives early, checks email constantly" isTextArea />
        <InputField name="reactions" label="Reactions to Events" placeholder="e.g., Becomes quiet under pressure" isTextArea />

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex justify-end gap-4 pt-4">
          <button type="button" onClick={onCancel} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition">
            Cancel
          </button>
          <button type="submit" disabled={isLoading} className="bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-md transition flex items-center">
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
