import { useState } from 'react';
import AuthPage from './components/AuthPage';
import CeoPage from './components/CeoPage';
import Countdown from './components/Countdown';
import RevealPage from './components/RevealPage';
import Confetti from './components/Confetti';

export default function App() {
  const [phase, setPhase] = useState('auth');
  return (
    <>
      <style>{`
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:.8} 100%{transform:scale(1.35);opacity:0} }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes float-badge { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes rocket-launch { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-120px) scale(0.2);opacity:0} }
        @keyframes cleared-stamp { 0%{transform:scale(2) rotate(-20deg);opacity:0} 60%{transform:scale(.9) rotate(3deg);opacity:1} 100%{transform:scale(1) rotate(0);opacity:1} }
        @keyframes nebula-pulse { 0%,100%{opacity:.4;transform:scale(1)} 50%{opacity:.7;transform:scale(1.05)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 30px rgba(110,200,0,0.3)} 50%{box-shadow:0 0 70px rgba(110,200,0,0.8),0 0 120px rgba(110,200,0,0.3)} }
        @keyframes beam { 0%{height:0;opacity:0} 20%{opacity:1} 100%{height:300px;opacity:0} }
        button:active { transform: scale(0.97); }
      `}</style>
      <Confetti active={phase === 'reveal'} />
      {phase === 'auth'      && <AuthPage     onComplete={() => setPhase('ceo')} />}
      {phase === 'ceo'       && <CeoPage      onLaunch={() => setPhase('countdown')} onBack={() => setPhase('auth')} />}
      {phase === 'countdown' && <Countdown    onComplete={() => setPhase('reveal')} />}
      {phase === 'reveal'    && <RevealPage />}
    </>
  );
}
