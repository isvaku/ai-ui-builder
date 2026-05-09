import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import type { AppPhase } from './types';

interface SplitViewProps {
  initialPrompt: string;
}

function SplitViewPlaceholder({ initialPrompt }: SplitViewProps) {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
      <p className="text-neutral-500 text-sm">
        Split view coming soon — prompt: <span className="text-neutral-300">"{initialPrompt}"</span>
      </p>
    </div>
  );
}

function App() {
  const [phase, setPhase] = useState<AppPhase>('landing');
  const [initialPrompt, setInitialPrompt] = useState('');

  const handleFirstSubmit = (prompt: string) => {
    setInitialPrompt(prompt);
    setPhase('split');
  };

  if (phase === 'split') {
    return <SplitViewPlaceholder initialPrompt={initialPrompt} />;
  }

  return <LandingPage onSubmit={handleFirstSubmit} />;
}

export default App;
