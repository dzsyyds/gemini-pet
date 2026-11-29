export function createSoundSynth({ isEnabled = () => true } = {}) {
  let ctx = null;

  function ensureCtx() {
    if (!isEnabled()) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume().catch(() => {}); } catch {}
    }
    return ctx;
  }

  function tone(audioCtx, { type = 'sine', freqStart, freqEnd, startOffset = 0, duration = 0.12, peak = 0.055 }) {
    const t0 = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.02, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.015);
  }

  function play(kind) {
    if (!isEnabled()) return false;
    const audioCtx = ensureCtx();
    if (!audioCtx) return false;
    try {
      if (kind === 'CHIME') {
        tone(audioCtx, { type: 'sine', freqStart: 1046.5, freqEnd: 1174.7, duration: 0.09, peak: 0.045 });
        tone(audioCtx, { type: 'sine', freqStart: 1567.98, freqEnd: 1567.98, startOffset: 0.07, duration: 0.13, peak: 0.04 });
      } else if (kind === 'PURR') {
        tone(audioCtx, { type: 'triangle', freqStart: 120, freqEnd: 138, duration: 0.14, peak: 0.055 });
        tone(audioCtx, { type: 'triangle', freqStart: 132, freqEnd: 112, startOffset: 0.15, duration: 0.16, peak: 0.045 });
      } else if (kind === 'SPARKLE') {
        tone(audioCtx, { type: 'sine', freqStart: 1318.5, startOffset: 0.0, duration: 0.08, peak: 0.04 });
        tone(audioCtx, { type: 'sine', freqStart: 1661.2, startOffset: 0.055, duration: 0.09, peak: 0.042 });
        tone(audioCtx, { type: 'sine', freqStart: 1975.5, startOffset: 0.11, duration: 0.14, peak: 0.045 });
      } else if (kind === 'BOING') {
        tone(audioCtx, { type: 'sine', freqStart: 250, freqEnd: 520, duration: 0.09, peak: 0.05 });
        tone(audioCtx, { type: 'sine', freqStart: 520, freqEnd: 310, startOffset: 0.08, duration: 0.1, peak: 0.035 });
      } else if (kind === 'ANGRY') {
        tone(audioCtx, { type: 'sawtooth', freqStart: 230, freqEnd: 170, duration: 0.08, peak: 0.03 });
        tone(audioCtx, { type: 'sawtooth', freqStart: 210, freqEnd: 145, startOffset: 0.09, duration: 0.09, peak: 0.03 });
      }
      return true;
    } catch {
      return false;
    }
  }

  return {
    play,
    unlock: () => Boolean(ensureCtx()),
  };
}
