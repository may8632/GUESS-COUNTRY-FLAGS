let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  delaySec: number,
  gainPeak: number,
  type: OscillatorType = 'sine',
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playStartChime(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 0, 0.08, 'triangle');
  playTone(659.25, 0.18, 0.07, 0.08, 'triangle');
}

export function playCorrectSound(muted: boolean) {
  if (muted) return;
  playTone(587.33, 0.14, 0, 0.09, 'triangle');
  playTone(783.99, 0.22, 0.08, 0.1, 'triangle');
}

export function playWrongSound(muted: boolean) {
  if (muted) return;
  playTone(311.13, 0.16, 0, 0.08, 'sine');
  playTone(261.63, 0.24, 0.1, 0.07, 'sine');
}

export function playFinishFanfare(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.15, 0, 0.08, 'triangle');
  playTone(659.25, 0.15, 0.09, 0.08, 'triangle');
  playTone(783.99, 0.18, 0.18, 0.09, 'triangle');
  playTone(1046.5, 0.34, 0.28, 0.1, 'triangle');
}
