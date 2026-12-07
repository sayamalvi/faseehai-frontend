import { cn } from '@/lib/utils';
import type { AgentState } from './orb';

interface BarVisualizerProps {
  state?: AgentState;
  barCount?: number;
  paused?: boolean;
  className?: string;
}

const DEFAULT_WEIGHTS = [0.35, 0.6, 0.85, 0.5, 0.95, 0.7, 1.0, 0.65, 0.85, 0.45, 0.75, 0.4];

/**
 * ElevenLabs-inspired BarVisualizer for real-time audio level feedback.
 */
export function BarVisualizer({
  state = 'idle',
  barCount = 12,
  paused = false,
  className,
}: BarVisualizerProps) {
  const active = state !== 'idle' && !paused;

  return (
    <div
      className={cn('flex items-center justify-center gap-1 h-8', className)}
      aria-hidden="true"
    >
      {Array.from({ length: barCount }).map((_, idx) => {
        const w = DEFAULT_WEIGHTS[idx % DEFAULT_WEIGHTS.length];
        return (
          <span
            key={idx}
            className={cn(
              'w-1 rounded-full transition-all duration-300',
              state === 'idle'
                ? 'bg-muted-foreground/40'
                : 'bg-primary',
              active && 'animate-pulse'
            )}
            style={{
              height: active
                ? `${Math.round(w * 100)}%`
                : `${Math.round(w * 42)}%`,
              animationDelay: `${idx * 90}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
