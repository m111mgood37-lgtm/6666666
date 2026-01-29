
export enum StoryLine {
  WISH = 'WISH',
  PET = 'PET',
  WEIGHT_LOSS = 'WEIGHT_LOSS',
  REBIRTH = 'REBIRTH'
}

export interface PetInfo {
  id: string;
  name: string;
  type: 'cat' | 'dog' | 'rabbit' | 'hamster';
  icon: string;
}

export interface RebirthIdentity {
  virtual: string;
  real: string;
  description: string;
  icon: string;
}

export interface DailyOption {
  id: string;
  text: string;
  amount: number;
  feedback: string;
  extraFeedback?: string; // e.g., for pets or bargain feels
}

export interface GameState {
  currentScene: 'WELCOME' | 'INIT' | 'DAILY' | 'SUCCESS' | 'PROGRESS' | 'ENDING';
  storyLine: StoryLine | null;
  balance: number;
  targetAmount: number;
  currentDay: number;
  totalDays: number;
  selectedPet: PetInfo | null;
  selectedIdentity: RebirthIdentity | null;
  history: Array<{ day: number; amount: number; text: string }>;
}
