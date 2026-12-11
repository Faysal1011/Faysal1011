// Original procedural Web Audio foley engine.
// Muted by default, never autoplays, and requires explicit user activation.

let audioCtx = null;
let noiseBuffer = null;
let soundEnabled = false;
let masterVolume = 0.45; // 0..1
let ambientEnabled = false;
let ambientNodes = null;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 1.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Soft pink-ish filtered noise
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
  }
  noiseBuffer = buffer;
  return noiseBuffer;
}

export function setSoundState({ enabled, volume, ambient }) {
  if (typeof enabled === 'boolean') {
    soundEnabled = enabled;
  }
  if (typeof volume === 'number') {
    masterVolume = Math.max(0, Math.min(1, volume));
  }
  if (typeof ambient === 'boolean') {
    ambientEnabled = ambient;
  }

  if (!soundEnabled) {
    stopAmbientTone();
  } else if (ambientEnabled) {
    startAmbientTone();
  } else {
    stopAmbientTone();
  }

  if (ambientNodes && audioCtx) {
    const targetGain = soundEnabled && ambientEnabled ? masterVolume * 0.032 : 0.0001;
    ambientNodes.master.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.15);
  }
}

export function playPaperRustle() {
  if (!soundEnabled || masterVolume <= 0.01) return;
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(920, now);
    filter.frequency.exponentialRampToValueAtTime(1750, now + 0.11);
    filter.frequency.exponentialRampToValueAtTime(760, now + 0.24);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    const peak = 0.16 * masterVolume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(now, Math.random() * 0.4, 0.28);
  } catch {
    // Visual experience remains identical without audio.
  }
}

export function playPencilStroke() {
  if (!soundEnabled || masterVolume <= 0.01) return;
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(2200, now);

    const gain = ctx.createGain();
    const peak = 0.055 * masterVolume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    src.connect(highpass);
    highpass.connect(gain);
    gain.connect(ctx.destination);

    src.start(now, Math.random() * 0.4, 0.16);
  } catch {
    // Ignore audio errors silently.
  }
}

export function playGlassyChime(frequency = 523.25) {
  if (!soundEnabled || masterVolume <= 0.01) return;
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequency, now);

    // Gentle octave-fifth harmonic partial for warm celesta/glass quality
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequency * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.18, now);

    const peak = 0.065 * masterVolume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc1.connect(gain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.68);
    osc2.stop(now + 0.68);
  } catch {
    // Ignore audio errors silently.
  }
}

function startAmbientTone() {
  if (ambientNodes || !soundEnabled || !ambientEnabled) return;
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(masterVolume * 0.032, now + 0.9);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    // Warm soft room chord (C4 + G4 at near-inaudible studio level)
    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(196, now);

    const oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.setValueAtTime(293.66, now);

    const oscBGain = ctx.createGain();
    oscBGain.gain.setValueAtTime(0.55, now);

    oscA.connect(filter);
    oscB.connect(oscBGain);
    oscBGain.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    oscA.start(now);
    oscB.start(now);

    ambientNodes = { oscA, oscB, master };
  } catch {
    ambientNodes = null;
  }
}

export function stopAmbientTone() {
  if (!ambientNodes || !audioCtx) return;
  try {
    const { oscA, oscB, master } = ambientNodes;
    const now = audioCtx.currentTime;
    master.gain.setTargetAtTime(0.0001, now, 0.08);
    setTimeout(() => {
      try {
        oscA.stop();
        oscB.stop();
      } catch {
        // already stopped
      }
    }, 300);
  } catch {
    // ignore
  } finally {
    ambientNodes = null;
  }
}
