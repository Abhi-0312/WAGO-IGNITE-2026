import { useEffect, useRef } from 'react';
import StarField from './StarField';
import { playCountdownBeep, playRocketIgnition } from '../audio';

export default function Countdown({ onComplete }) {
  const numRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    const bg = bgRef.current;
    if (!el) return;
    const seq = [5, 4, 3, 2, 1, 0];
    let i = 0;

    function showNext() {
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      el.style.opacity = '0';
      el.style.transform = 'scale(1.6)';
      setTimeout(() => {
        el.textContent = seq[i];
        playCountdownBeep(seq[i]);
        // brighten background as countdown progresses
        if (bg) {
          const intensity = (i / seq.length) * 0.3;
          bg.style.background = `radial-gradient(circle at 50% 100%, rgba(110,200,0,${intensity}), rgba(20,40,0,${intensity*0.5}), #020408 60%)`;
        }
        i++;
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = 'scale(0.4)';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          el.style.transition = 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.34,1.56,0.64,1)';
          el.style.opacity = '1';
          el.style.transform = 'scale(1)';
          if (i < seq.length) setTimeout(showNext, 1100);
          else {
            playRocketIgnition();
            setTimeout(onComplete, 1600);
          }
        }));
      }, 230);
    }
    setTimeout(showNext, 300);
  }, [onComplete]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 500, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div ref={bgRef} style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 100%, rgba(110,200,0,0), #020408 60%)', transition: 'background 0.8s ease' }} />
      <StarField speed={2} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 6, color: '#6EC800', marginBottom: '1rem', opacity: 0.7 }}>
          IGNITE 2026 — T-MINUS
        </p>
        <div
          ref={numRef}
          style={{
            fontSize: 'min(52vw,340px)', fontWeight: 900, color: '#6EC800', lineHeight: 1,
            textShadow: '0 0 120px rgba(110,200,0,0.8), 0 0 240px rgba(110,200,0,0.4)',
            fontFamily: "'Space Grotesk',sans-serif",
          }}
        >5</div>
        <p style={{ fontSize: 13, color: '#444', marginTop: '1.5rem', letterSpacing: 4, textTransform: 'uppercase' }}>
          STANDBY FOR LAUNCH
        </p>
        {/* Rocket at bottom */}
        <div style={{ fontSize: 48, marginTop: '2rem', animation: 'float-badge 1s ease-in-out infinite' }}>🚀</div>
      </div>
    </div>
  );
}
