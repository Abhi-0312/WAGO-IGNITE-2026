export default function Nebula() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {/* Deep space nebula layers */}
      <div style={{
        position: 'absolute', width: '140%', height: '140%', top: '-20%', left: '-20%',
        background: 'radial-gradient(ellipse 80% 60% at 20% 30%, rgba(30,0,80,0.6) 0%, transparent 70%)',
        animation: 'nebula-pulse 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', width: '140%', height: '140%', top: '-20%', left: '-20%',
        background: 'radial-gradient(ellipse 60% 80% at 80% 70%, rgba(0,40,80,0.5) 0%, transparent 70%)',
        animation: 'nebula-pulse 12s ease-in-out infinite reverse',
      }} />
      <div style={{
        position: 'absolute', width: '140%', height: '140%', top: '-20%', left: '-20%',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,60,20,0.25) 0%, transparent 60%)',
        animation: 'nebula-pulse 10s ease-in-out infinite 3s',
      }} />
      {/* Green ignite glow at bottom */}
      <div style={{
        position: 'absolute', bottom: '-10%', left: '50%', transform: 'translateX(-50%)',
        width: '120%', height: '40%',
        background: 'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(110,200,0,0.12) 0%, transparent 70%)',
      }} />
    </div>
  );
}
