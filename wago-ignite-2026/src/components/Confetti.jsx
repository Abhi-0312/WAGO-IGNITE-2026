import { useEffect, useRef } from 'react';

export default function Confetti({ active }) {
  const cvRef = useRef(null);
  const stateRef = useRef({ running: false, lastT: 0, parts: [] });

  useEffect(() => {
    if (!active) return;
    const cv = cvRef.current;
    const ctx = cv.getContext('2d');
    const s = stateRef.current;

    function resize() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    const cols = ['#6EC800','#8ddd10','#ffffff','#aaf040','#fff176','#b8ff5a','#a0c8ff'];
    s.parts = Array.from({ length: 140 }, () => ({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height - cv.height,
      vx: (Math.random() - 0.5) * 2.5,
      vy: Math.random() * 2.2 + 1,
      w: Math.random() * 14 + 5,
      h: Math.random() * 7 + 3,
      col: cols[Math.floor(Math.random() * cols.length)],
      ang: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.09,
      wob: Math.random() * 0.05,
      wt: Math.random() * 100,
    }));
    s.running = true;

    function draw(ts) {
      if (!s.running) return;
      if (ts - s.lastT < 28) { requestAnimationFrame(draw); return; }
      s.lastT = ts;
      ctx.clearRect(0, 0, cv.width, cv.height);
      s.parts.forEach(p => {
        p.wt += p.wob;
        p.x += p.vx + Math.sin(p.wt) * 0.7;
        p.y += p.vy;
        p.ang += p.spin;
        if (p.y > cv.height + 15) { p.y = -15; p.x = Math.random() * cv.width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.ang);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    return () => { s.running = false; window.removeEventListener('resize', resize); };
  }, [active]);

  return (
    <canvas ref={cvRef} style={{
      position: 'fixed', inset: 0, pointerEvents: 'none',
      zIndex: 9999, display: active ? 'block' : 'none',
    }} />
  );
}
