
export enum Tone {
  ACADEMIC = 'Academic',
  PROFESSIONAL = 'Professional',
  CONVERSATIONAL = 'Conversational',
  SIMPLE = 'Simple / Layman',
  NEUTRAL = 'Neutral'
}

export interface EnhancementResult {
  enhancedText: string;
  summary: {
    sentenceFlow: string;
    clarityImprovement: string;
    toneAlignment: string;
    overallReadability: string;
  };
}

export interface AppState {
  inputText: string;
  selectedTone: Tone;
  simplificationMode: boolean;
  isLoading: boolean;
  result: EnhancementResult | null;
  error: string | null;
}
