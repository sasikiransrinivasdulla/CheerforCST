import { useState, useRef } from 'react';
import { HeroSection } from './components/HeroSection';
import { MatchReveal } from './components/MatchReveal';
import { TeamSection } from './components/TeamSection';
import { AudioController } from './components/AudioController';

function App() {
  const [hasRevealed, setHasRevealed] = useState(false);
  const matchRevealRef = useRef<HTMLDivElement>(null);

  const handleReveal = () => {
    setHasRevealed(true);

    // Slight delay to allow the section to mount and animate in
    setTimeout(() => {
      matchRevealRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="bg-cst-dark min-h-screen text-white font-sans selection:bg-cst-primary selection:text-white pb-20 no-scrollbar overflow-x-hidden">
      <HeroSection onReveal={handleReveal} hasRevealed={hasRevealed} />

      <div ref={matchRevealRef}>
        <MatchReveal isVisible={hasRevealed} />
      </div>

      <TeamSection isVisible={hasRevealed} />

      <AudioController hasRevealed={hasRevealed} />
    </div>
  );
}

export default App;
