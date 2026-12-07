import { Languages, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Conversation, Message } from '@/components/ui/conversation';
import type { TranscriptMessage } from '@/types/tutor';
import { BrandMark } from './BrandMark';

interface TranscriptPanelProps {
  messages: TranscriptMessage[];
  personaName: string;
  onCloseMobile?: () => void;
}

export function TranscriptPanel({
  messages,
  personaName,
  onCloseMobile,
}: TranscriptPanelProps) {
  return (
      <Card
      role="region"
      aria-label="Transcript"
      className="h-full w-full rounded-none lg:rounded-2xl border-l lg:border flex flex-col overflow-hidden p-0 gap-0"
    >
      {/* Header */}
          <div className="h-12 shrink-0 px-5 border-b flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Languages className="w-4 h-4 text-primary" />
              <span>Transcript</span>
            </div>

            {onCloseMobile && (
                <Button
            type="button"
                variant="ghost"
                size="icon"
                onClick={onCloseMobile}
                className="lg:hidden min-h-[44px] min-w-[44px]"
                aria-label="Close transcript"
              >
                <X className="w-4 h-4" />
          </Button>
        )}
        </div>

          {/* Conversation Body */}
          <div className="flex-1 min-h-0 flex flex-col p-5">
            {messages.length === 0 ? (
                      <div className="rounded-xl border bg-muted/50 p-4 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Start speaking…
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Your conversation with {personaName} will appear here in real time.
                        </p>
                      </div>
                      ) : (
                      <Conversation>
                        {messages.map((msg) => (
                          <Message
                            key={msg.id}
                            from={msg.sender === 'ai' ? 'assistant' : 'user'}
                            senderLabel={msg.sender === 'ai' ? personaName : 'You'}
                            avatar={
                              msg.sender === 'ai' ? (
                                <div
                                  className="h-5 px-1.5 rounded-md bg-muted flex items-center justify-center text-foreground"
                                  aria-hidden="true"
                                >
                                  <BrandMark className="h-3 w-auto" />
                                </div>
                  ) : undefined
                }
              >
                {msg.text}
              </Message>
            ))}
          </Conversation>
        )}
      </div >
    </Card >
  );
}
