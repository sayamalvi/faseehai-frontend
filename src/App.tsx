import { useEffect, useState } from 'react';
import { ConfigBar } from './components/ConfigBar';
import { Header } from './components/Header';
import { TranscriptPanel } from './components/TranscriptPanel';
import { VoiceStage } from './components/VoiceStage';
import { SAMPLE_TRANSCRIPT, VOICE_PERSONAS } from './data/mockData';
import type {
  ConnectionStatus,
  ThemeMode,
  TranscriptMessage,
  TutorConfig,
} from './types/tutor';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isConnected, setIsConnected] = useState(false);
  const [status, setStatus] = useState<ConnectionStatus>('ready');
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [mobileTranscriptOpen, setMobileTranscriptOpen] = useState(false);

  const [config, setConfig] = useState<TutorConfig>({
    languageId: 'en-US',
    skillLevelId: 'basic',
    topicId: 'free-chat',
    personaId: 'charon',
    microphoneId: 'scarlett-solo',
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleConfigChange = (next: Partial<TutorConfig>) => {
    setConfig((prev) => ({ ...prev, ...next }));
  };

  const handleToggleConnect = () => {
    if (isConnected) {
      setIsConnected(false);
      setStatus('ready');
      setMessages([]);
      return;
    }

    setIsConnected(true);
    setStatus('listening');
    setMessages(SAMPLE_TRANSCRIPT);
  };

  const activePersona =
    VOICE_PERSONAS.find((p) => p.id === config.personaId)?.name ?? 'Charon';

  return (
      <div className="min-h-dvh w-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-xs focus:font-semibold"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-ink)',
          }}
        >
          Skip to studio
        </a>

        <Header
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          onOpenTranscriptMobile={() => setMobileTranscriptOpen(true)}
          transcriptCount={messages.length}
        />

            <main id="main-content" className="flex-1 flex flex-col">
              <section
                className="hero flex-1 flex flex-col min-h-svh pt-14"
              >
                <div className="wrap flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-6 py-5 sm:py-6 flex flex-col gap-5">
                  {/* Compact Studio Heading + Hard Fact */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                    <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                      Your AI voice language tutor
                    </h1>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      6 languages · 4 AI voices · Local BYOK
                    </p>
                  </div>

                  {/* 2-Column Studio Workspace */}
                  <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 gap-5">
                    {/* Left Studio Column: Configuration Strip + Voice Stage */}
                    <div className="lg:col-span-7 flex-1 min-h-0 flex flex-col gap-4">
                      <ConfigBar
                        config={config}
                        onChange={handleConfigChange}
                        isConnected={isConnected}
                      />

                      <VoiceStage
                        status={status}
                        isConnected={isConnected}
                        theme={theme}
                        config={config}
                        onMicrophoneChange={(microphoneId) =>
                          handleConfigChange({ microphoneId })
                        }
                        onToggleConnect={handleToggleConnect}
                      />
                    </div>

                    {/* Right Editorial Column: Transcript */}
                      <div className="hidden lg:block lg:col-span-5 min-h-0">
                        <TranscriptPanel
                          messages={messages}
                          personaName={activePersona}
                        />
                      </div>
                    </div>
                  </div>

              {/* Mobile Transcript Drawer */}
              {mobileTranscriptOpen && (
                <div
                  className="lg:hidden fixed inset-0 z-40 flex justify-end"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Transcript"
                >
                  <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
                    onClick={() => setMobileTranscriptOpen(false)}
                  />
                  <div className="relative z-50 w-80 sm:w-96 max-w-[90vw] h-full">
                    <TranscriptPanel
                      messages={messages}
                      personaName={activePersona}
                      onCloseMobile={() => setMobileTranscriptOpen(false)}
                    />
                  </div>
                </div>
              )}
            </section>
        </main>
      </div>
      );
}

      export default App;
