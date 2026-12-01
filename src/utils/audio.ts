// Web Audio API procedural sound synthesizer (Zero external asset dependencies)

export type SoundType =
  | 'click'
  | 'success'
  | 'transform'
  | 'notification'
  | 'flip'
  | 'quizCorrect'
  | 'quizIncorrect'
  | 'pledgeComplete';

export interface SoundNote {
  waveform: OscillatorType;
  startFreq: number;
  endFreq?: number;
  freqRamp?: 'exponential' | 'step';
  delay: number;
  duration: number;
  gain: number;
  lowpassHz?: number;
}

export const SOUND_PRESETS: Record<SoundType, readonly SoundNote[]> = {
  click: [
    {
      waveform: 'sine',
      startFreq: 480,
      endFreq: 320,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.05,
      gain: 0.04
    }
  ],
  success: [
    { waveform: 'triangle', startFreq: 523.25, delay: 0, duration: 0.25, gain: 0.05 },
    { waveform: 'triangle', startFreq: 659.25, delay: 0.07, duration: 0.25, gain: 0.05 },
    { waveform: 'triangle', startFreq: 783.99, delay: 0.14, duration: 0.25, gain: 0.05 },
    { waveform: 'triangle', startFreq: 1046.5, delay: 0.21, duration: 0.25, gain: 0.05 }
  ],
  transform: [
    {
      waveform: 'sine',
      startFreq: 340,
      endFreq: 880,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.45,
      gain: 0.04
    }
  ],
  notification: [
    {
      waveform: 'sine',
      startFreq: 587.33,
      endFreq: 880,
      freqRamp: 'step',
      delay: 0,
      duration: 0.2,
      gain: 0.03
    }
  ],
  flip: [
    {
      waveform: 'sine',
      startFreq: 260,
      endFreq: 420,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.08,
      gain: 0.03
    }
  ],
  // Subtle two-note ascending confirmation chime for correct quiz answers
  quizCorrect: [
    {
      waveform: 'sine',
      startFreq: 659.25, // E5
      delay: 0,
      duration: 0.11,
      gain: 0.032
    },
    {
      waveform: 'sine',
      startFreq: 880, // A5
      delay: 0.065,
      duration: 0.16,
      gain: 0.038
    }
  ],
  // Gentle, non-jarring descending cue for incorrect quiz answers
  quizIncorrect: [
    {
      waveform: 'triangle',
      startFreq: 329.63, // E4
      delay: 0,
      duration: 0.11,
      gain: 0.028,
      lowpassHz: 900
    },
    {
      waveform: 'triangle',
      startFreq: 261.63, // C4
      delay: 0.075,
      duration: 0.17,
      gain: 0.024,
      lowpassHz: 750
    }
  ],
  // Warm celebratory chord arpeggio for completing and signing the Digital Pledge
  pledgeComplete: [
    {
      waveform: 'triangle',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.28,
      gain: 0.04,
      lowpassHz: 2400
    },
    {
      waveform: 'triangle',
      startFreq: 659.25, // E5
      delay: 0.065,
      duration: 0.28,
      gain: 0.04,
      lowpassHz: 2400
    },
    {
      waveform: 'triangle',
      startFreq: 783.99, // G5
      delay: 0.13,
      duration: 0.3,
      gain: 0.042,
      lowpassHz: 2600
    },
    {
      waveform: 'sine',
      startFreq: 1046.5, // C6
      delay: 0.195,
      duration: 0.42,
      gain: 0.045
    },
    {
      waveform: 'sine',
      startFreq: 1174.66, // D6 subtle upper shimmer
      delay: 0.25,
      duration: 0.38,
      gain: 0.022
    }
  ]
};

export function getSoundPreset(type: SoundType): readonly SoundNote[] {
  return SOUND_PRESETS[type];
}

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function toggleAudioMute(): boolean {
  isMuted = !isMuted;
  return isMuted;
}

export function getAudioMuted(): boolean {
  return isMuted;
}

export function setAudioMuted(muted: boolean): void {
  isMuted = muted;
}

export function playSound(type: SoundType, ctxOverride?: AudioContext | null): void {
  if (isMuted) return;
  const ctx = ctxOverride !== undefined ? ctxOverride : getAudioContext();
  if (!ctx) return;

  const preset = getSoundPreset(type);
  const now = ctx.currentTime;

  try {
    preset.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + note.delay;
      const stopAt = startAt + note.duration;

      osc.type = note.waveform;
      osc.frequency.setValueAtTime(note.startFreq, startAt);

      if (note.endFreq !== undefined) {
        if (note.freqRamp === 'step') {
          osc.frequency.setValueAtTime(note.endFreq, startAt + Math.min(0.08, note.duration * 0.5));
        } else {
          osc.frequency.exponentialRampToValueAtTime(note.endFreq, stopAt);
        }
      }

      gain.gain.setValueAtTime(note.gain, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, stopAt);

      if (note.lowpassHz && typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(note.lowpassHz, startAt);
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }

      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(stopAt);
    });
  } catch {
    // Ignore audio autoplay restrictions
  }
}
