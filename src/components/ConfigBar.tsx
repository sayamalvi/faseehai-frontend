import { Label } from '@/components/ui/label';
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
  SKILL_LEVELS,
  VOICE_PERSONAS,
} from '@/data/mockData';
import type { TutorConfig } from '@/types/tutor';

interface ConfigBarProps {
  config: TutorConfig;
  onChange: (next: Partial<TutorConfig>) => void;
  isConnected: boolean;
}

interface ConfigSelectProps {
  id: string;
  label: string;
  value: string;
  disabled: boolean;
  onValueChange: (value: string) => void;
  options: { id: string; label: string }[];
}

  function ConfigSelect({
    id,
    label,
    value,
    disabled,
    onValueChange,
    options,
  }: ConfigSelectProps) {
  return (
        <div className="flex flex-col gap-1.5 min-w-0">
        <Label
          htmlFor={id}
          className="text-xs font-medium text-muted-foreground"
        >
          {label}
      </Label>
      <Select
        value={value}
        onValueChange={(val) => {
          if (val) onValueChange(val);
        }}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className="w-full min-h-[44px] bg-card text-[13px] font-medium"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
              <SelectItem key={opt.id} value={opt.id}>
                {opt.label}
            </SelectItem>
          ))}
        </SelectContent >
      </Select >
    </div >
  );
}

export function ConfigBar({ config, onChange, isConnected }: ConfigBarProps) {
  return (
    <div
      role="region"
      aria-label="Configuration"
      className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3"
    >
        <ConfigSelect
        id="tutor-language"
        label="Language"
        value={config.languageId}
        disabled={isConnected}
        onValueChange={(languageId) => onChange({ languageId })}
        options={LANGUAGES.map((l) => ({
          id: l.id,
          label: `${l.label} (${l.region})`,
        }))}
      />

        <ConfigSelect
        id="tutor-skill"
        label="Skill Level"
        value={config.skillLevelId}
        disabled={isConnected}
        onValueChange={(skillLevelId) => onChange({ skillLevelId })}
        options={SKILL_LEVELS}
      />

        <ConfigSelect
        id="tutor-topic"
        label="Conversation Topic"
        value={config.topicId}
        disabled={isConnected}
        onValueChange={(topicId) => onChange({ topicId })}
        options={CONVERSATION_TOPICS}
      />

        <ConfigSelect
        id="tutor-persona"
        label="AI Voice Persona"
        value={config.personaId}
        disabled={isConnected}
        onValueChange={(personaId) => onChange({ personaId })}
        options={VOICE_PERSONAS.map((p) => ({
          id: p.id,
          label: `${p.name} · ${p.tone}`,
        }))}
      />
    </div>
  );
}
