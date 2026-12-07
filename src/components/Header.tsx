import { MessageSquareText, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ThemeMode } from '@/types/tutor';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTranscriptMobile: () => void;
  transcriptCount: number;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenTranscriptMobile,
  transcriptCount,
}: HeaderProps) {
  return (
      <header className="fixed top-0 inset-x-0 z-30 h-14 border-b bg-card/95 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-6 flex items-center justify-between">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-3">
              <div className="h-8 px-2 rounded-lg border bg-muted flex items-center justify-center text-foreground">
                <BrandMark className="h-5 w-auto" />
              </div>
                <span className="text-[15px] font-semibold tracking-tight text-foreground">
                  faseeh<span className="text-primary">ai</span>
                </span>
            </div>

              {/* Right: Appearance Toggle, User Badge & Mobile Transcript */}
              <div className="flex items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onToggleTheme}
                  className="min-h-[44px] sm:min-h-0 sm:h-8 gap-1.5"
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-primary" />
                  )}
                  <span className="hidden sm:inline">Appearance</span>
                </Button>

                <div
                  className="h-8 w-8 rounded-full border bg-muted flex items-center justify-center text-xs font-semibold text-foreground select-none"
                  title="Profile"
                >
                  N
                </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onOpenTranscriptMobile}
                className="lg:hidden relative min-h-[44px] min-w-[44px]"
                aria-label="Open transcript"
              >
                <MessageSquareText className="w-4 h-4" />
                {transcriptCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
                )}
              </Button>
            </div>
          </div>
      </header>
      );
}
