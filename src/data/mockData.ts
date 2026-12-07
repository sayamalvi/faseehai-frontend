import type {
  LanguageOption,
  MicrophoneOption,
  SkillLevelOption,
  TopicOption,
  TranscriptMessage,
  VoicePersonaOption,
} from '../types/tutor';

export const LANGUAGES: LanguageOption[] = [
  { id: 'en-US', label: 'English', region: 'United States' },
  { id: 'en-GB', label: 'English', region: 'United Kingdom' },
  { id: 'hi-IN', label: 'Hindi', region: 'India' },
  { id: 'es-ES', label: 'Spanish', region: 'Spain' },
  { id: 'fr-FR', label: 'French', region: 'France' },
  { id: 'ja-JP', label: 'Japanese', region: 'Japan' },
];

export const SKILL_LEVELS: SkillLevelOption[] = [
  { id: 'basic', label: 'Basic' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

export const CONVERSATION_TOPICS: TopicOption[] = [
  { id: 'free-chat', label: 'Free Chat' },
  { id: 'social-party', label: 'Party & Socializing' },
  { id: 'travel', label: 'Travel & Directions' },
  { id: 'restaurant', label: 'Ordering Food' },
  { id: 'interview', label: 'Job Interview' },
];

export const VOICE_PERSONAS: VoicePersonaOption[] = [
  { id: 'charon', name: 'Charon', tone: 'Informative' },
  { id: 'kore', name: 'Kore', tone: 'Warm' },
  { id: 'fenrir', name: 'Fenrir', tone: 'Energetic' },
  { id: 'aoede', name: 'Aoede', tone: 'Calm' },
];

export const MICROPHONES: MicrophoneOption[] = [
  { id: 'scarlett-solo', label: 'Scarlett Solo USB' },
  { id: 'macbook-mic', label: 'MacBook Pro Microphone' },
  { id: 'system-default', label: 'System Default Input' },
];

export const SAMPLE_TRANSCRIPT: TranscriptMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Yes, saying "The music is good" is a correct way to say that in English. It\'s a nice way to start a conversation. What else could you say at a party?',
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'I don\'t know maybe you suggest me what phrases I can use.',
  },
  {
    id: 'msg-3',
    sender: 'ai',
    text: 'You could also say something like, "Are you from around here?" or "How do you know the host?" These are good ways to learn more about the other person. Do you want to practice saying those?',
  },
  {
    id: 'msg-4',
    sender: 'user',
    text: 'Yeah, I would like to practice saying those.',
  },
  {
    id: 'msg-5',
    sender: 'ai',
    text: 'Great! Let\'s try "Are you from around here?" How would you say that?',
  },
];
