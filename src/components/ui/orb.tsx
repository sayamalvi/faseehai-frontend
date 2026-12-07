import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export type AgentState = 'idle' | 'listening' | 'speaking';

interface OrbProps {
  agentState?: AgentState;
  colors?: [string, string];
  paused?: boolean;
  className?: string;
}

/**
 * ElevenLabs-inspired reactive Canvas Voice Orb.
 * Renders layered organic harmonic rings that respond to idle, listening, and speaking states.
 */
export function Orb({
  agentState = 'idle',
  colors = ['#dafa9c', '#4d7c0f'],
  paused = false,
  className,
}: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let phase = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 220;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const draw = () => {
      const cx = size / 2;
      const cy = size / 2;
      ctx.clearRect(0, 0, size, size);

      const isIdle = agentState === 'idle';
      const isSpeaking = agentState === 'speaking';
      const baseRadius = isIdle ? 56 : isSpeaking ? 64 : 60;
      const amp = isIdle ? 2.5 : isSpeaking ? 9 : 5.5;
      const speed = isIdle ? 0.015 : isSpeaking ? 0.06 : 0.035;

      // Ambient outer halo
      const halo = ctx.createRadialGradient(cx, cy, baseRadius * 0.4, cx, cy, 102);
      halo.addColorStop(0, `${colors[0]}33`);
      halo.addColorStop(0.65, `${colors[1]}18`);
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 102, 0, Math.PI * 2);
      ctx.fill();

      // Layered organic rings
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const points = 72;
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const wave1 = Math.sin(angle * 3 + phase * (1 + layer * 0.35)) * amp;
          const wave2 = Math.cos(angle * 5 - phase * 0.8 + layer) * (amp * 0.5);
          const r = baseRadius - layer * 7 + wave1 + wave2;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();

        if (layer === 0) {
          const grad = ctx.createLinearGradient(
            cx - baseRadius,
            cy - baseRadius,
            cx + baseRadius,
            cy + baseRadius
          );
          grad.addColorStop(0, colors[0]);
          grad.addColorStop(1, colors[1]);
          ctx.fillStyle = `${colors[0]}1f`;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = grad;
          ctx.stroke();
        } else {
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = layer === 1 ? `${colors[0]}66` : `${colors[1]}55`;
          ctx.stroke();
        }
      }

      // Inner core sphere
      const core = ctx.createRadialGradient(
        cx - 12,
        cy - 14,
        6,
        cx,
        cy,
        baseRadius * 0.62
      );
      core.addColorStop(0, colors[0]);
      core.addColorStop(1, colors[1]);
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 0.56, 0, Math.PI * 2);
      ctx.fill();

      if (!prefersReduced && !paused && agentState !== 'idle') {
        phase += speed;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [agentState, colors, paused]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Voice agent orb (${agentState})`}
      className={cn('w-[180px] h-[180px] sm:w-[220px] sm:h-[220px]', className)}
    />
  );
}
