import { useState } from 'react';
import { IMG_WAGO } from '../images';
import StarField from './StarField';
import Nebula from './Nebula';
import DEPTS from '../depts';

function Avatar({ head, size = 52 }) {
  const [err, setErr] = useState(false);
  const initials = head.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  if (err) {
    return (
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: 'linear-gradient(135deg,#1a3300,#2d5500)',
        border: '2px solid rgba(110,200,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.33, fontWeight: 700, color: '#6EC800', flexShrink: 0,
      }}>{initials}</div>
    );
  }
  return (
    <img
      src={head.photo} alt={head.name}
      onError={() => setErr(true)}
      style={{
        width: size, height: size, borderRadius: '50%', objectFit: 'cover',
        border: '2px solid rgba(110,200,0,0.5)', flexShrink: 0,
      }}
    />
  );
}

function CeoAvatar() {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div style={{
        width: 100, height: 100, borderRadius: '50%',
        background: 'linear-gradient(135deg,#3a2800,#7a5500)',
        border: '3px solid rgba(255,200,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 28, fontWeight: 700, color: '#ffd700',
        boxShadow: '0 0 30px rgba(255,200,0,0.3)',
      }}>CEO</div>
    );
  }
  return (
    <img
      src="/photos/CEO.jpg"
      alt="CEO"
      onError={() => setErr(true)}
      style={{
        width: 100, height: 100, borderRadius: '50%', objectFit: 'cover',
        border: '3px solid rgba(255,200,0,0.7)',
        boxShadow: '0 0 30px rgba(255,200,0,0.3)',
      }}
    />
  );
}

export default function CeoPage({ onLaunch, onBack }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflowY: 'auto',
    }}>
      <StarField speed={0.8} />
      <Nebula />
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: 640, width: '100%',
        padding: '2rem 1.5rem 3rem',
        textAlign: 'center',
      }}>
        <img src={IMG_WAGO} alt="WAGO" style={{ height: 44, mixBlendMode: 'screen', marginBottom: '0.5rem' }} />
        <div style={{
          fontSize: 26, fontWeight: 900, color: '#6EC800',
          letterSpacing: 5, fontFamily: "'Space Grotesk',sans-serif",
          textShadow: '0 0 30px rgba(110,200,0,0.5)', marginBottom: '1rem',
        }}>IGNITE 2026</div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: '1.5rem' }}>
          <CeoAvatar />
          <div style={{
            fontSize: 11, color: '#ffd700', letterSpacing: 2,
            textTransform: 'uppercase', fontWeight: 700,
            textShadow: '0 0 12px rgba(255,200,0,0.5)',
          }}>⭐ LAUNCH COMMANDER — CEO</div>
        </div>

        <p style={{ fontSize: 11, color: '#6EC800', letterSpacing: 3, textTransform: 'uppercase', marginBottom: '0.4rem', opacity: 0.8 }}>
          ALL SYSTEMS NOMINAL
        </p>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0', marginBottom: '0.3rem' }}>
          Ready to <span style={{ color: '#6EC800' }}>ignite</span>
        </h2>
        <p style={{ fontSize: 12, color: '#555', fontStyle: 'italic', marginBottom: '1.5rem' }}>
          Fostering a culture of innovation — because we can, and we will.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: '2rem', maxWidth: 480, width: '100%', margin: '0 auto 2rem' }}>
          {DEPTS.map((d, i) => (
            <div key={d.id} style={{
              background: 'rgba(110,200,0,0.06)',
              border: '0.5px solid rgba(110,200,0,0.3)',
              borderRadius: 12, padding: '0.6rem 0.7rem',
              display: 'flex', alignItems: 'center', gap: 7,
              backdropFilter: 'blur(8px)',
              animation: `float-badge ${3 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {d.heads.map((h, j) => (
                  <Avatar key={j} head={h} size={d.heads.length > 1 ? 26 : 34} />
                ))}
              </div>
              <div style={{ textAlign: 'left', minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6EC800' }}>{d.name}</div>
                {d.heads.map((h, j) => (
                  <div key={j} style={{ fontSize: 9, color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {h.name.split(' ')[0]}
                  </div>
                ))}
                <div style={{ fontSize: 9, color: '#2a5a00', letterSpacing: 1, marginTop: 2 }}>✓ CLEARED</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              position: 'absolute', borderRadius: '50%',
              border: `${1.5 - i * 0.3}px solid rgba(110,200,0,${0.35 - i * 0.1})`,
              inset: -(20 + i * 20),
              animation: `pulse-ring 2s ease ${i * 0.5}s infinite`,
              pointerEvents: 'none',
            }} />
          ))}
          <button
            onClick={onLaunch}
            style={{
              width: 210, height: 210, borderRadius: '50%',
              background: 'radial-gradient(circle at 38% 35%, #a2f040, #6EC800, #2d5500)',
              border: '3px solid #6EC800',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 6,
              boxShadow: '0 0 60px rgba(110,200,0,0.5), 0 0 120px rgba(110,200,0,0.2), inset 0 2px 0 rgba(255,255,255,0.2)',
              animation: 'glowPulse 2s ease infinite',
              position: 'relative', zIndex: 2, cursor: 'pointer',
              transition: 'transform 0.15s',
            }}
          >
            <span style={{ fontSize: 52, pointerEvents: 'none' }}>🚀</span>
            <span style={{
              fontSize: 13, fontWeight: 900, color: '#08230a',
              letterSpacing: 2, textAlign: 'center', lineHeight: 1.3,
              pointerEvents: 'none', fontFamily: "'Space Grotesk',sans-serif",
              whiteSpace: 'pre',
            }}>{'IGNITE\n2026'}</span>
          </button>
        </div>

        <br />
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', fontSize: 12, color: '#444', cursor: 'pointer', padding: '0.5rem 1rem' }}
        >← Back to authorization</button>
      </div>
    </div>
  );
}
