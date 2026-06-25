let AC = null;
function getAC() {
  if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
  return AC;
}

function note(freq, start, dur, vol=0.4, type='sine', attack=0.01, decay=0.1) {
  const ac = getAC(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.connect(g); g.connect(ac.destination);
  o.type = type; o.frequency.value = freq;
  const t = ac.currentTime + start;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.start(t); o.stop(t + dur + 0.05);
}

function noise(start, dur, vol=0.5, freqCenter=500) {
  const ac = getAC(); if (!ac) return;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
  const s = ac.createBufferSource(); s.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freqCenter; f.Q.value = 0.8;
  const g = ac.createGain();
  const t = ac.currentTime + start;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t);
}

export function playSuccess() {
  note(523, 0, 0.1, 0.25, 'sine');
  note(784, 0.08, 0.15, 0.25, 'sine');
}

export function playError() {
  note(150, 0, 0.2, 0.3, 'sawtooth');
}

export function playAllAuth() {
  [523,659,784,1047].forEach((f,i) => note(f, i*0.1, 0.3, 0.4, 'sine'));
}

export function playCountdownBeep(n) {
  if (n === 0) {
    // Electronic ignition sequence at zero
    noise(0, 0.3, 0.6, 200);
    noise(0, 0.5, 0.4, 80);
    note(110, 0, 0.5, 0.5, 'sawtooth');
    note(220, 0.1, 0.4, 0.4, 'square');
    note(440, 0.25, 0.6, 0.5, 'sine');
    note(880, 0.4, 0.8, 0.6, 'sine');
  } else {
    // Electronic tick
    noise(0, 0.06, 0.3, 1200);
    note(880, 0, 0.08, 0.2, 'square');
  }
}

export function playRocketIgnition() {
  // Building rumble
  noise(0, 2.0, 0.3, 60);
  noise(0, 2.0, 0.2, 120);
  // Rising whine
  const ac = getAC(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.connect(g); g.connect(ac.destination);
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(40, ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(800, ac.currentTime + 2.5);
  g.gain.setValueAtTime(0.3, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 2.5);
  o.start(ac.currentTime); o.stop(ac.currentTime + 2.6);
}

export function playFanfare() {
  // Electronic tech fanfare
  noise(0, 0.1, 0.7, 300);
  const melody = [[261,0],[329,0.15],[392,0.3],[523,0.5],[659,0.7],[784,0.95],[1047,1.2],[784,1.5],[1047,1.8],[1318,2.1]];
  melody.forEach(([f,t]) => {
    note(f, t, 0.35, 0.45, 'sine');
    note(f*1.5, t+0.01, 0.25, 0.15, 'sine');
  });
  // Bass hits
  [0, 0.5, 1.2, 2.1].forEach(t => note(65, t, 0.25, 0.5, 'sawtooth'));
}

export function playWhoosh() {
  const ac = getAC(); if (!ac) return;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * 1.4), ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.6);
  const s = ac.createBufferSource(); s.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 0.7;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.65, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1.4);
  s.connect(f); f.connect(g); g.connect(ac.destination); s.start();
}
