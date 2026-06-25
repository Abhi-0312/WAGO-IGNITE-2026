import { useEffect, useRef } from 'react';
import { IMG_KICK } from '../images';

export default function Box3D({ lidOpen, showLogo }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ floatT: 0, lidA: 0, img: null, imgLoaded: false });

  useEffect(() => {
    const img = new Image();
    img.onload = () => { stateRef.current.imgLoaded = true; };
    img.src = IMG_KICK;
    stateRef.current.img = img;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;
    let raf;

    function draw() {
      const W = 300, H = 300;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = 140 + Math.sin(state.floatT) * 9;
      const S = 70;
      const RX = 0.866, RY = 0.5, DX = -0.866, DY = 0.5, UY = -1;

      function iso(r, d, u) {
        return { x: cx + S * (r * RX + d * DX), y: cy + S * (r * RY + d * DY + u * UY) };
      }

      function poly(pts, fill, stroke) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        ctx.strokeStyle = stroke || 'rgba(110,200,0,0.7)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      const A = iso(-1,-1,-1), B = iso(1,-1,-1), C = iso(1,1,-1), D = iso(-1,1,-1);
      const E = iso(-1,-1,1), F = iso(1,-1,1), G = iso(1,1,1), HH = iso(-1,1,1);

      // Three visible faces
      poly([A,D,HH,E], '#e0e0e0');
      poly([B,C,G,F], '#eeeeee');
      poly([A,B,F,E], '#ffffff');

      // Kickbox logo on front face
      if (showLogo && state.imgLoaded) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.lineTo(F.x,F.y); ctx.lineTo(E.x,E.y);
        ctx.closePath(); ctx.clip();
        const xs = [A.x,B.x,F.x,E.x], ys = [A.y,B.y,F.y,E.y];
        const x0 = Math.min(...xs), x1 = Math.max(...xs);
        const y0 = Math.min(...ys), y1 = Math.max(...ys);
        ctx.drawImage(state.img, x0+8, y0+8, x1-x0-16, y1-y0-16);
        ctx.restore();
        poly([A,B,F,E], null);
      }

      // Inner glow
      if (state.lidA > 15) {
        const al = Math.min(0.5, (state.lidA - 15) / 90 * 0.5);
        const top = iso(0, 0, 1);
        const grd = ctx.createRadialGradient(top.x, top.y, 2, top.x, top.y, S * 0.85);
        grd.addColorStop(0, `rgba(110,200,0,${al})`);
        grd.addColorStop(1, 'rgba(110,200,0,0)');
        ctx.beginPath();
        ctx.ellipse(top.x, top.y, S * 0.85, S * 0.45, 0, 0, Math.PI * 2);
        ctx.fillStyle = grd; ctx.fill();
      }

      // Lid
      const rad = state.lidA * Math.PI / 180;
      const LP0 = iso(-1,-1,1), LP1 = iso(1,-1,1);
      const cosR = Math.cos(rad), sinR = Math.sin(rad);
      const LM0 = iso(-1, -1 + 2*cosR, 1 + 2*sinR);
      const LM1 = iso( 1, -1 + 2*cosR, 1 + 2*sinR);
      const lg = ctx.createLinearGradient(LP0.x, LP0.y, LM0.x, LM0.y);
      lg.addColorStop(0, '#f5f5f5'); lg.addColorStop(1, '#ffffff');
      ctx.beginPath();
      ctx.moveTo(LP0.x, LP0.y); ctx.lineTo(LP1.x, LP1.y);
      ctx.lineTo(LM1.x, LM1.y); ctx.lineTo(LM0.x, LM0.y);
      ctx.closePath();
      ctx.fillStyle = lg; ctx.fill();
      ctx.strokeStyle = 'rgba(110,200,0,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
    }

    function loop() {
      state.floatT += 0.016;
      if (lidOpen && state.lidA < 110) state.lidA += 0.75;
      draw();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [lidOpen, showLogo]);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={300}
      style={{ display: 'block', margin: '0 auto' }}
    />
  );
}
