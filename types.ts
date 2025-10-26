
export enum PersonalityColor {
  Red = 'RED',
  Yellow = 'YELLOW',
  Green = 'GREEN',
  Blue = 'BLUE',
}

export interface Profile {
  id: string;
  name: string;
  relation: string;
  traits: string;
  behaviorNotes: string;
  habits: string;
  reactions: string;
  color: PersonalityColor;
  rationale: string;
}

export interface Advice {
  communication: string;
  conflict: string;
  motivation: string;
  avoid: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}
