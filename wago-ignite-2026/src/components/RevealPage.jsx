import { useState, useEffect, useRef } from 'react';
import StarField from './StarField';
import Nebula from './Nebula';
import { IMG_WAGO, IMG_KICK, IMG_LIGHT, IMG_GROW, IMG_FLASH, IMG_ROCKET, IMG_TOOL } from '../images';
import { playWhoosh, playFanfare } from '../audio';

const ICONS = [
  { src: IMG_LIGHT, label: 'Innovate' },
  { src: IMG_GROW,  label: 'Grow'     },
  { src: IMG_FLASH, label: 'Energize' },
  { src: IMG_ROCKET,label: 'Launch'   },
  { src: IMG_TOOL,  label: 'Build'    },
];

function useTimed(ms) {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), ms); return () => clearTimeout(t); }, [ms]);
  return on;
}

function Box3D({ lidOpen, showLogo }) {
  const cvRef = useRef(null);
  const st = useRef({ floatT: 0, lidA: 0, img: null, loaded: false });

  useEffect(() => {
    const img = new Image();
    img.onload = () => { st.current.loaded = true; };
    img.src = IMG_KICK;
    st.current.img = img;
  }, []);

  useEffect(() => {
    const cv = cvRef.current;
    const ctx = cv.getContext('2d');
    const s = st.current;
    let raf;
    function draw() {
      ctx.clearRect(0, 0, 280, 260);
      const cx = 140, cy = 120 + Math.sin(s.floatT) * 9, S = 65;
      const RX=0.866,RY=0.5,DX=-0.866,DY=0.5,UY=-1;
      function iso(r,d,u){ return {x:cx+S*(r*RX+d*DX), y:cy+S*(r*RY+d*DY+u*UY)}; }
      function poly(pts,fill,stroke){
        ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
        pts.slice(1).forEach(p=>ctx.lineTo(p.x,p.y)); ctx.closePath();
        if(fill){ctx.fillStyle=fill;ctx.fill();}
        ctx.strokeStyle=stroke||"rgba(110,200,0,0.7)"; ctx.lineWidth=1.5; ctx.stroke();
      }
      const A=iso(-1,-1,-1),B=iso(1,-1,-1),C=iso(1,1,-1),D=iso(-1,1,-1);
      const E=iso(-1,-1,1),F=iso(1,-1,1),G=iso(1,1,1),HH=iso(-1,1,1);
      poly([A,D,HH,E],"#d8d8d8");
      poly([B,C,G,F],"#eeeeee");
      poly([A,B,F,E],"#ffffff");
      if(showLogo && s.loaded){
        ctx.save();
        ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.lineTo(F.x,F.y); ctx.lineTo(E.x,E.y); ctx.closePath(); ctx.clip();
        const xs=[A.x,B.x,F.x,E.x],ys=[A.y,B.y,F.y,E.y];
        ctx.drawImage(s.img,Math.min(...xs)+8,Math.min(...ys)+8,Math.max(...xs)-Math.min(...xs)-16,Math.max(...ys)-Math.min(...ys)-16);
        ctx.restore(); poly([A,B,F,E],null);
      }
      if(s.lidA>15){
        const al=Math.min(0.55,(s.lidA-15)/90*0.55);
        const tp=iso(0,0,1);
        const grd=ctx.createRadialGradient(tp.x,tp.y,2,tp.x,tp.y,S*0.9);
        grd.addColorStop(0,`rgba(110,200,0,${al})`); grd.addColorStop(1,"rgba(110,200,0,0)");
        ctx.beginPath(); ctx.ellipse(tp.x,tp.y,S*0.9,S*0.48,0,0,Math.PI*2);
        ctx.fillStyle=grd; ctx.fill();
      }
      const rad=s.lidA*Math.PI/180;
      const LP0=iso(-1,-1,1),LP1=iso(1,-1,1);
      const LM0=iso(-1,-1+2*Math.cos(rad),1+2*Math.sin(rad));
      const LM1=iso(1,-1+2*Math.cos(rad),1+2*Math.sin(rad));
      const lg=ctx.createLinearGradient(LP0.x,LP0.y,LM0.x,LM0.y);
      lg.addColorStop(0,"#f8f8f8"); lg.addColorStop(1,"#ffffff");
      ctx.beginPath(); ctx.moveTo(LP0.x,LP0.y); ctx.lineTo(LP1.x,LP1.y);
      ctx.lineTo(LM1.x,LM1.y); ctx.lineTo(LM0.x,LM0.y); ctx.closePath();
      ctx.fillStyle=lg; ctx.fill();
      ctx.strokeStyle="rgba(110,200,0,0.9)"; ctx.lineWidth=1.5; ctx.stroke();
    }
    function loop(){ s.floatT+=0.016; if(lidOpen&&s.lidA<112)s.lidA+=0.8; draw(); raf=requestAnimationFrame(loop); }
    raf=requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(raf);
  },[lidOpen,showLogo]);

  return <canvas ref={cvRef} width={280} height={260} style={{display:'block',margin:'0 auto'}} />;
}

export default function RevealPage() {
  const lidOpen   = useTimed(4000);
  const showLogo  = useTimed(7000);
  const showIc0   = useTimed(28000);
  const showIc1   = useTimed(30000);
  const showIc2   = useTimed(32000);
  const showIc3   = useTimed(34000);
  const showIc4   = useTimed(36000);
  const showLogos = useTimed(40000);
  const showEye   = useTimed(41500);
  const showTitle = useTimed(42800);
  const showSub   = useTimed(44000);
  const showPill  = useTimed(45200);
  const showC0    = useTimed(46500);
  const showC1    = useTimed(47800);
  const showC2    = useTimed(49000);
  const showC3    = useTimed(50200);
  const showRst   = useTimed(52000);

  const icOn = [showIc0,showIc1,showIc2,showIc3,showIc4];
  const cOn  = [showC0,showC1,showC2,showC3];

  useEffect(() => {
    playWhoosh();
    const t = setTimeout(playFanfare, 7500);
    return () => clearTimeout(t);
  }, []);

  const fx = (on, extra={}) => ({
    opacity: on?1:0, transform: on?'translateY(0)':'translateY(24px)',
    transition: 'opacity 0.9s ease, transform 0.9s ease', ...extra,
  });

  return (
    <div style={{ minHeight:'100vh', position:'relative', overflowY:'auto' }}>
      <StarField speed={1.2} />
      <Nebula />

      {/* Light beam from box */}
      {lidOpen && (
        <div style={{
          position:'fixed', top:0, left:'50%', transform:'translateX(-50%)',
          width:4, background:'linear-gradient(180deg,rgba(110,200,0,0.8),rgba(110,200,0,0))',
          zIndex:2, pointerEvents:'none',
          animation:'beam 2s ease-out forwards',
        }}/>
      )}

      <div style={{ position:'relative', zIndex:1, maxWidth:800, margin:'0 auto', padding:'2rem 1rem 5rem', textAlign:'center' }}>

        {/* Box */}
        <div style={{ padding:'1.5rem 0 0.5rem', minHeight:280, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Box3D lidOpen={lidOpen} showLogo={showLogo} />
        </div>

        {/* Icons */}
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:16, padding:'1.5rem 0', maxWidth:600, margin:'0 auto' }}>
          {ICONS.map((ic,i) => (
            <div key={i} style={{
              display:'flex', flexDirection:'column', alignItems:'center', gap:7,
              opacity: icOn[i]?1:0,
              transform: icOn[i]?'translateY(0) scale(1)':'translateY(30px) scale(0.3)',
              transition:'opacity 0.7s cubic-bezier(0.34,1.56,0.64,1), transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
            }}>
              <div style={{
                width:72,height:72,borderRadius:16,
                background:'rgba(255,255,255,0.04)',
                border:'1.5px solid rgba(110,200,0,0.35)',
                display:'flex',alignItems:'center',justifyContent:'center',
                backdropFilter:'blur(10px)',
                boxShadow:'0 0 20px rgba(110,200,0,0.15)',
              }}>
                <img src={ic.src} alt={ic.label} style={{width:44,height:44,objectFit:'contain'}}/>
              </div>
              <span style={{fontSize:12,fontWeight:600,color:'#6EC800'}}>{ic.label}</span>
            </div>
          ))}
        </div>

        {/* Logo row */}
        <div style={{...fx(showLogos), display:'flex', alignItems:'center', justifyContent:'center', gap:20, marginBottom:'1.25rem', flexWrap:'wrap'}}>
          <img src={IMG_WAGO} alt="WAGO" style={{height:44,mixBlendMode:'screen'}}/>
          <div style={{width:1,height:44,background:'rgba(110,200,0,0.3)'}}/>
          <img src={IMG_KICK} alt="WAGO Kickbox" style={{height:44,background:'#fff',borderRadius:8,padding:'3px 7px'}}/>
        </div>

        <p style={{...fx(showEye), fontSize:10,color:'#6EC800',letterSpacing:4,textTransform:'uppercase',fontWeight:700,marginBottom:'0.45rem'}}>
          WAGO INDIA KICKBOX 2026 — LIVE
        </p>

        <h2 style={{...fx(showTitle), fontSize:36,fontWeight:800,color:'#fff',lineHeight:1.1,marginBottom:'0.5rem',fontFamily:"'Space Grotesk',sans-serif"}}>
          Where ideas become<br/><span style={{color:'#6EC800'}}>unstoppable.</span>
        </h2>

        <p style={{...fx(showSub), fontSize:14,color:'rgba(255,255,255,0.6)',marginBottom:'1.5rem',fontStyle:'italic',borderLeft:'3px solid #6EC800',paddingLeft:'0.9rem',textAlign:'left',maxWidth:480,margin:'0 auto 1.5rem'}}>
          Fostering a culture of innovation — because we can, and we will.
        </p>

        <div style={{...fx(showPill), display:'inline-flex',alignItems:'center',gap:8,background:'rgba(110,200,0,0.1)',color:'#6EC800',border:'0.5px solid rgba(110,200,0,0.3)',borderRadius:99,padding:'6px 18px',fontSize:13,fontWeight:500,marginBottom:'1.5rem'}}>
          <span style={{width:8,height:8,background:'#6EC800',borderRadius:'50%',animation:'pulse-dot 1.2s ease infinite'}}/>
          WAGO India Kickbox 2026 is live!
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))',gap:10,marginBottom:'1.5rem'}}>
          {[
            {icon:'💡',title:'Spark an idea',desc:'Every revolution starts with one bold thought. What is yours?'},
            {icon:'👥',title:'9 teams, one mission',desc:'All departments united to build something extraordinary.'},
            {icon:'🏆',title:'2026 begins now',desc:'Bigger stakes, bolder ideas, unstoppable momentum.'},
            {icon:'🚀',title:'Launch your vision',desc:'The Kickbox is open. The runway is clear. Now go build it.'},
          ].map((c,i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.03)',
              border:'0.5px solid rgba(110,200,0,0.2)',
              borderRadius:12,padding:'1.1rem',textAlign:'left',
              backdropFilter:'blur(8px)',
              opacity:cOn[i]?1:0, transform:cOn[i]?'translateY(0)':'translateY(16px)',
              transition:'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <span style={{fontSize:22,display:'block',marginBottom:8}}>{c.icon}</span>
              <h4 style={{fontSize:13,fontWeight:600,color:'#f0f0f0',marginBottom:4}}>{c.title}</h4>
              <p style={{fontSize:11,color:'#555',lineHeight:1.55}}>{c.desc}</p>
            </div>
          ))}
        </div>

        {showRst && (
          <button onClick={()=>window.location.reload()} style={{background:'none',border:'0.5px solid rgba(255,255,255,0.1)',borderRadius:12,padding:'0.6rem 1.5rem',fontSize:11,color:'#444',marginTop:'0.5rem'}}>
            ↺ Restart for demo
          </button>
        )}
      </div>
    </div>
  );
}
