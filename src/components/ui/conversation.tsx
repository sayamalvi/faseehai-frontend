import type { ReactNode } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ConversationProps {
  children: ReactNode;
  className?: string;
}

export function Conversation({ children, className }: ConversationProps) {
  return (
    <ScrollArea className={cn('flex-1 min-h-0 pr-3', className)}>
      <div className="space-y-4 py-1">{children}</div>
    </ScrollArea>
  );
}

interface MessageProps {
  from: 'assistant' | 'user';
  senderLabel: string;
  avatar?: ReactNode;
  children: ReactNode;
}

export function Message({
  from,
  senderLabel,
  avatar,
  children,
}: MessageProps) {
  const isAssistant = from === 'assistant';

  return (
    <div
      className={cn(
        'flex flex-col gap-1.5',
        isAssistant ? 'items-start' : 'items-end'
      )}
    >
      <div className="flex items-center gap-2">
        {isAssistant && avatar}
        <span className="text-xs font-medium text-muted-foreground">
          {senderLabel}
        </span>
      </div>
      <div
        className={cn(
          'max-w-[88%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed',
          isAssistant
            ? 'rounded-tl-sm bg-muted text-foreground border-l-2 border-primary'
            : 'rounded-tr-sm bg-primary text-primary-foreground'
        )}
      >
        {children}
      </div>
    </div>
  );
}
