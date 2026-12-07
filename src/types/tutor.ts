export type ThemeMode = 'dark' | 'light';

export type ConnectionStatus = 'ready' | 'listening' | 'speaking';

export interface LanguageOption {
  id: string;
  label: string;
  region: string;
}

export interface SkillLevelOption {
  id: string;
  label: string;
}

export interface TopicOption {
  id: string;
  label: string;
}

export interface VoicePersonaOption {
  id: string;
  name: string;
  tone: string;
}

export interface MicrophoneOption {
  id: string;
  label: string;
}

export interface TranscriptMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

export interface TutorConfig {
  languageId: string;
  skillLevelId: string;
  topicId: string;
  personaId: string;
  microphoneId: string;
}
