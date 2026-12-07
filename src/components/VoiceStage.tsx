import { Mic, Pause, PhoneOff, Play } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { BarVisualizer } from '@/components/ui/bar-visualizer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { type AgentState, Orb } from '@/components/ui/orb';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  CONVERSATION_TOPICS,
  LANGUAGES,
  MICROPHONES,
  SKILL_LEVELS,
  VOICE_PERSONAS,
} from '@/data/mockData';
import type { ConnectionStatus, ThemeMode, TutorConfig } from '@/types/tutor';

interface VoiceStageProps {
  status: ConnectionStatus;
  isConnected: boolean;
  theme: ThemeMode;
  config: TutorConfig;
  onMicrophoneChange: (id: string) => void;
  onToggleConnect: () => void;
}

const STATUS_COPY: Record<ConnectionStatus, string> = {
  ready: 'Ready to talk',
  listening: 'Listening…',
  speaking: 'Tutor speaking…',
};

export function VoiceStage({
  status,
  isConnected,
  theme,
  config,
  onMicrophoneChange,
  onToggleConnect,
}: VoiceStageProps) {
  const [motionPaused, setMotionPaused] = useState(false);

  const activeLanguage = LANGUAGES.find((l) => l.id === config.languageId);
  const activeLevel = SKILL_LEVELS.find((s) => s.id === config.skillLevelId);
  const activeTopic = CONVERSATION_TOPICS.find((t) => t.id === config.topicId);
  const activePersona = VOICE_PERSONAS.find((p) => p.id === config.personaId);

  const agentState: AgentState = !isConnected
    ? 'idle'
    : status === 'speaking'
      ? 'speaking'
      : 'listening';

  const orbColors: [string, string] =
    theme === 'dark' ? ['#dafa9c', '#4d7c0f'] : ['#0f0f0f', '#52525b'];

  return (
    <Card
      role="region"
      aria-label="Voice stage"
      className="flex-1 min-h-0 flex flex-col justify-between p-4 sm:p-7 gap-4"
    >
      {/* Top Row: Status Badge + Active Session Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge
          variant={isConnected ? 'default' : 'secondary'}
          className="gap-2 px-3 py-1 rounded-full text-xs font-medium"
          role="status"
          aria-live="polite"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isConnected ? 'bg-primary-foreground' : 'bg-muted-foreground'
            }`}
          />
          <span>{STATUS_COPY[status]}</span>
        </Badge>

        <span className="text-xs font-medium text-muted-foreground">
          {activeLanguage?.label} · {activeLevel?.label} · {activeTopic?.label}
        </span>
      </div >

      {/* Centerpiece: ElevenLabs-style Reactive Orb + BarVisualizer */}
      <div className="my-auto py-2 sm:py-4 flex flex-col items-center justify-center gap-3">
        <div className="relative flex items-center justify-center">
          <Orb
            agentState={agentState}
            colors={orbColors}
            paused={motionPaused}
          />

          {isConnected && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMotionPaused((prev) => !prev)}
              className="absolute -bottom-1 right-0 h-7 px-2 text-[11px] gap-1"
              aria-label={motionPaused ? 'Resume visualizer' : 'Pause visualizer'}
            >
              {motionPaused ? (
                <>
                  <Play className="w-3 h-3" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Pause</span>
                </>
              )}
            </Button>
          )}
        </div>

        <BarVisualizer
          state={agentState}
          barCount={14}
          paused={motionPaused}
          className="w-40"
        />

        <div className="text-left sm:text-center space-y-1 w-full max-w-md">
          <p className="text-sm font-medium text-foreground">
            {isConnected
              ? `Speaking with ${activePersona?.name ?? 'Charon'}`
              : `Practice ${activeLanguage?.label ?? 'English'} with ${activePersona?.name ?? 'Charon'}`}
          </p>
          <p className="text-xs text-muted-foreground">
            {isConnected
              ? 'Your microphone is live. Speak naturally at your own pace.'
              : 'Select your preferences above and connect your microphone to start.'}
          </p>
        </div>
      </div>

    {/* Bottom Control Bar: Microphone Input + Connect Action */ }
    < div className = "flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 pt-4 border-t" >
        <div className="flex flex-col gap-1.5 sm:w-64">
          <Label
            htmlFor="mic-input"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Microphone</span>
          </Label>
          <Select
            value={config.microphoneId}
            onValueChange={(val) => {
              if (val) onMicrophoneChange(val);
            }}
          >
            <SelectTrigger id="mic-input" className="w-full min-h-[44px] text-[13px] font-medium">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MICROPHONES.map((mic) => (
                <SelectItem key={mic.id} value={mic.id}>
                  {mic.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select >
        </div >

    <Button
      type="button"
      variant={isConnected ? 'destructive' : 'default'}
      onClick={onToggleConnect}
      className="min-h-[44px] px-6 gap-2 font-semibold cursor-pointer"
    >
      {isConnected ? (
        <>
          <PhoneOff className="w-4 h-4" />
          <span>Disconnect</span>
        </>
      ) : (
        <>
          <Mic className="w-4 h-4" />
          <span>Connect</span>
        </>
      )}
    </Button>
      </div >
    </Card >
  );
}
