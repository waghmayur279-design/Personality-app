
import type { PersonalityColor } from './types';

export const PERSONALITY_COLORS: Record<PersonalityColor, string> = {
  RED: 'bg-personality-red',
  YELLOW: 'bg-personality-yellow',
  GREEN: 'bg-personality-green',
  BLUE: 'bg-personality-blue',
};

export const PERSONALITY_TEXT_COLORS: Record<PersonalityColor, string> = {
  RED: 'text-personality-red',
  YELLOW: 'text-personality-yellow',
  GREEN: 'text-personality-green',
  BLUE: 'text-personality-blue',
};

export const PERSONALITY_BORDER_COLORS: Record<PersonalityColor, string> = {
  RED: 'border-personality-red',
  YELLOW: 'border-personality-yellow',
  GREEN: 'border-personality-green',
  BLUE: 'border-personality-blue',
};

export const PERSONALITY_DESCRIPTIONS: Record<PersonalityColor, { title: string; description: string }> = {
  RED: {
    title: 'Dominant',
    description: 'Direct, decisive, and results-oriented. They are strong-willed, take charge, and focus on achieving goals quickly.',
  },
  YELLOW: {
    title: 'Influential',
    description: 'Optimistic, sociable, and enthusiastic. They enjoy collaborating, sharing ideas, and inspiring others.',
  },
  GREEN: {
    title: 'Stable',
    description: 'Calm, patient, and supportive. They are reliable team players who value cooperation and harmony.',
  },
  BLUE: {
    title: 'Analytical',
    description: 'Precise, logical, and detail-oriented. They value accuracy, quality, and follow procedures carefully.',
  },
};
