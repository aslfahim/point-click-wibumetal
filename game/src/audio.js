// The Velvet Vault — audio.js
// One job: every sound, synthesized live with WebAudio. No audio files,
// no network, no samples — just oscillators and filtered noise.

let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, durMs, type = 'sine', gain = 0.12, whenMs = 0, slideTo = null) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + whenMs / 1000;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + durMs / 1000);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + durMs / 1000 + 0.05);
}

function noise(durMs, gain = 0.08, freq = 1800, whenMs = 0) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + whenMs / 1000;
  const len = Math.max(1, Math.floor((c.sampleRate * durMs) / 1000));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(c.destination);
  src.start(t0);
}

// Named effects the game asks for by name.
export function playSfx(name) {
  switch (name) {
    case 'click': tone(660, 70, 'triangle', 0.10); break;
    case 'step': noise(60, 0.03, 500); break;
    case 'paper': noise(220, 0.07, 3200); noise(180, 0.05, 2600, 120); break;
    case 'swap': tone(520, 120, 'sine', 0.10); tone(780, 160, 'sine', 0.10, 110); break;
    case 'cut': noise(300, 0.09, 5200); tone(1900, 120, 'sine', 0.05, 60); break;
    case 'dial': tone(440, 60, 'square', 0.06); tone(554, 60, 'square', 0.06, 70); break;
    case 'open': tone(220, 500, 'sine', 0.12, 0, 440); tone(330, 500, 'sine', 0.08, 80, 660); break;
    case 'deny': tone(180, 180, 'sawtooth', 0.09, 0, 120); break;
    case 'alarm': tone(880, 200, 'square', 0.10); tone(880, 200, 'square', 0.10, 240); break;
    case 'win': [523, 659, 784, 1047].forEach((f, i) => tone(f, 320, 'sine', 0.11, i * 130)); break;
    default: tone(440, 60, 'sine', 0.08); break;
  }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

// A soft music-box loop for the night: started on first user gesture.
let musicTimer = null;
export function startMusic() {
  if (musicTimer) return;
  const notes = [392, 494, 587, 494, 440, 523, 659, 587];
  let i = 0;
  musicTimer = setInterval(() => {
    if (!muted) tone(notes[i % notes.length], 900, 'sine', 0.035);
    i++;
  }, 620);
}
