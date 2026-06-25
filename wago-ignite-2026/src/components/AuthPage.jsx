import { useState, useCallback } from 'react';
import { IMG_WAGO } from '../images';
import { playSuccess, playError, playAllAuth } from '../audio';
import StarField from './StarField';
import Nebula from './Nebula';
import DEPTS from '../depts';

function Avatar({ head, size = 48 }) {
  const [err, setErr] = useState(false);
  const initials = head.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  if (err) return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'linear-gradient(135deg, #1a3300, #2d5500)',
      border: '2px solid rgba(110,200,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.33, fontWeight: 700, color: '#6EC800', flexShrink: 0,
    }}>{initials}</div>
  );
  return (
    <img
      src={head.photo} alt={head.name}
      onError={() => setErr(true)}
      style={{
        width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0,
        border: '2px solid rgba(110,200,0,0.4)',
      }}
    />
  );
}

function DeptCard({ dept, isAuth, onAuth }) {
  const [val, setVal] = useState('');
  const [err, setErr] = useState(false);
  const [launching, setLaunching] = useState(false);

  function tryAuth() {
    if (isAuth) return;
    if (val.trim().toUpperCase() === dept.code) {
      setLaunching(true);
      playSuccess();
      setTimeout(() => onAuth(dept.id), 600);
    } else {
      setErr(true); setVal(''); playError();
      setTimeout(() => setErr(false), 1800);
    }
  }

  return (
    <div style={{
      background: isAuth
        ? 'linear-gradient(135deg, rgba(110,200,0,0.1), rgba(110,200,0,0.05))'
        : 'rgba(255,255,255,0.03)',
      border: `1.5px solid ${isAuth ? 'rgba(110,200,0,0.6)' : err ? '#ff4444' : 'rgba(255,255,255,0.08)'}`,
      borderRadius: 16,
      padding: '1rem',
      display: 'flex', flexDirection: 'column', gap: 10,
      transition: 'all 0.4s ease',
      boxShadow: isAuth ? '0 0 20px rgba(110,200,0,0.15), inset 0 0 20px rgba(110,200,0,0.05)' : 'none',
      position: 'relative', overflow: 'hidden',
      backdropFilter: 'blur(10px)',
    }}>
      {/* Rocket launch animation */}
      {launching && !isAuth && (
        <div style={{
          position: 'absolute', bottom: '50%', left: '50%', transform: 'translateX(-50%)',
          fontSize: 28, animation: 'rocket-launch 0.6s ease-out forwards', zIndex: 10,
        }}>🚀</div>
      )}

      {/* Dept name + status */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: isAuth ? '#6EC800' : '#f0f0f0', letterSpacing: 0.5 }}>
          {dept.name}
        </span>
        {isAuth && (
          <span style={{
            fontSize: 10, fontWeight: 700, color: '#6EC800',
            background: 'rgba(110,200,0,0.15)', border: '1px solid rgba(110,200,0,0.4)',
            borderRadius: 99, padding: '2px 8px', letterSpacing: 1,
            animation: 'cleared-stamp 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          }}>✓ CLEARED</span>
        )}
      </div>

      {/* Photos of heads */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        {dept.heads.map((h, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Avatar head={h} size={36} />
            <span style={{ fontSize: 11, color: isAuth ? '#8de030' : '#777', lineHeight: 1.3 }}>
              {h.name.split(' ')[0]}<br/>
              <span style={{ fontSize: 10, opacity: 0.7 }}>{h.name.split(' ').slice(1).join(' ')}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      {!isAuth && (
        <div style={{ display: 'flex', gap: 6 }}>
          <input
            type="password"
            value={val}
            onChange={e => setVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && tryAuth()}
            maxLength={12}
            autoComplete="off"
            placeholder="Enter code"
            style={{
              flex: 1, padding: '7px 10px', fontSize: 13, letterSpacing: 2,
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${err ? '#ff4444' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: 8, color: '#f0f0f0', outline: 'none',
              fontFamily: 'monospace', textAlign: 'center',
              transition: 'border-color 0.2s',
            }}
          />
          <button
            onClick={tryAuth}
            style={{
              padding: '7px 13px', fontSize: 16,
              background: 'rgba(110,200,0,0.15)',
              border: '1px solid rgba(110,200,0,0.35)',
              borderRadius: 8, color: '#6EC800',
              transition: 'background 0.2s',
            }}
          >🔑</button>
        </div>
      )}
      {err && <span style={{ fontSize: 10, color: '#ff6b6b', textAlign: 'center' }}>❌ Invalid code — try again</span>}
    </div>
  );
}

export default function AuthPage({ onComplete }) {
  const [auth, setAuth] = useState({});
  const authCount = Object.keys(auth).length;
  const allDone = authCount === DEPTS.length;

  const handleAuth = useCallback((id) => {
    setAuth(prev => {
      const next = { ...prev, [id]: true };
      if (Object.keys(next).length === DEPTS.length) setTimeout(playAllAuth, 300);
      return next;
    });
  }, []);

  const pct = (authCount / DEPTS.length) * 100;

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <StarField speed={0.6} />
      <Nebula />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', padding: '2rem 1rem 4rem' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', paddingBottom: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(110,200,0,0.15)' }}>
          <img src={IMG_WAGO} alt="WAGO" style={{ height: 48, mixBlendMode: 'screen', marginBottom: '0.75rem' }} />
          <div style={{
            fontSize: 32, fontWeight: 900, color: '#6EC800',
            letterSpacing: 6, fontFamily: "'Space Grotesk',sans-serif",
            textShadow: '0 0 40px rgba(110,200,0,0.5)', marginBottom: '0.4rem',
          }}>IGNITE 2026</div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(110,200,0,0.08)', color: '#6EC800',
            fontSize: 10, fontWeight: 600, padding: '3px 14px',
            borderRadius: 99, border: '0.5px solid rgba(110,200,0,0.3)',
            letterSpacing: 2, textTransform: 'uppercase', marginBottom: '0.6rem',
          }}>🛸 MISSION CONTROL — AUTHORIZATION REQUIRED</div>
          <h1 style={{ fontSize: 18, fontWeight: 500, marginBottom: '0.25rem', color: '#ccc' }}>Department Launch Authorization</h1>
          <p style={{ fontSize: 12, color: '#555', fontStyle: 'italic' }}>Fostering a culture of innovation — because we can, and we will.</p>
        </div>

        {/* Progress — fuel gauge style */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: '#555', letterSpacing: 1 }}>SYSTEMS ARMED</span>
            <span style={{ fontSize: 11, color: '#6EC800', fontWeight: 700 }}>{authCount}/{DEPTS.length}</span>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.04)', borderRadius: 99, height: 8,
            border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', borderRadius: 99,
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #3d7a00, #6EC800, #8ddd10)',
              boxShadow: pct > 0 ? '0 0 12px rgba(110,200,0,0.6)' : 'none',
              transition: 'width 0.6s ease',
            }} />
          </div>
        </div>

        {/* 3x3 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: '2rem' }}>
          {DEPTS.map(d => (
            <DeptCard key={d.id} dept={d} isAuth={!!auth[d.id]} onAuth={handleAuth} />
          ))}
        </div>

        {/* Proceed */}
        <div style={{ textAlign: 'center' }}>
          <button
            disabled={!allDone}
            onClick={onComplete}
            style={{
              padding: '1rem 3rem', fontSize: 16, fontWeight: 700,
              background: allDone ? 'linear-gradient(135deg, #3d7a00, #6EC800)' : 'rgba(255,255,255,0.04)',
              color: allDone ? '#000' : '#333',
              border: `1.5px solid ${allDone ? '#6EC800' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: 12, letterSpacing: 1,
              boxShadow: allDone ? '0 0 40px rgba(110,200,0,0.4)' : 'none',
              transition: 'all 0.4s ease',
              cursor: allDone ? 'pointer' : 'not-allowed',
              animation: allDone ? 'glowPulse 2s ease infinite' : 'none',
            }}
          >
            {allDone ? '🚀 PROCEED TO LAUNCH COMMAND' : `⏳ ${DEPTS.length - authCount} SYSTEMS REMAINING`}
          </button>
          <p style={{ fontSize: 12, color: allDone ? '#6EC800' : '#444', marginTop: '0.7rem', fontStyle: 'italic' }}>
            {allDone ? 'All systems nominal. Ready for launch sequence.' : 'Awaiting all department authorizations...'}
          </p>
        </div>
      </div>
    </div>
  );
}
