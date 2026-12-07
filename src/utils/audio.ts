// Web Audio API procedural sound synthesizer (Zero external asset dependencies)
// Refined, category-wise acoustic UI palette with soft attack envelopes,
// lowpass timbre shaping, active-voice anti-overlap fading, and gesture priming.

export type SoundType =
  // Legacy / shared aliases (preserved for compatibility)
  | 'click'
  | 'success'
  | 'transform'
  | 'notification'
  | 'flip'
  | 'quizCorrect'
  | 'quizIncorrect'
  | 'pledgeComplete'
  // Navigation
  | 'navMenu'
  | 'navTransition'
  | 'navConfirm'
  // General UI
  | 'uiPrimary'
  | 'uiSecondary'
  | 'uiToggle'
  | 'uiHover'
  // Understanding section
  | 'understandExpand'
  | 'understandCollapse'
  | 'understandCard'
  | 'understandComplete'
  // Impact section
  | 'impactCategory'
  | 'impactLayer'
  | 'impactReveal'
  // Take Action section
  | 'actionSelect'
  | 'actionComplete'
  | 'actionReport'
  // Simulator
  | 'simScenario'
  | 'simResponse'
  | 'simOptimal'
  | 'simTransition'
  | 'simResult'
  // Quiz
  | 'quizSelect'
  | 'quizNext'
  | 'quizComplete'
  // Toolkit
  | 'toolkitTap'
  | 'toolkitOpen'
  | 'toolkitComplete'
  // Resources & Clipboard
  | 'resourceSelect'
  | 'resourceOpen'
  | 'copyConfirm';

export type SoundCategory =
  | 'navigation'
  | 'ui'
  | 'understand'
  | 'impact'
  | 'action'
  | 'simulator'
  | 'quiz'
  | 'toolkit'
  | 'resources';

export interface SoundNote {
  waveform: OscillatorType;
  startFreq: number;
  endFreq?: number;
  freqRamp?: 'exponential' | 'step';
  delay: number;
  duration: number;
  gain: number;
  attack?: number;
  lowpassHz?: number;
  filterQ?: number;
}

export const SOUND_CATEGORIES: Record<SoundType, SoundCategory> = {
  click: 'ui',
  success: 'action',
  transform: 'simulator',
  notification: 'simulator',
  flip: 'understand',
  quizCorrect: 'quiz',
  quizIncorrect: 'quiz',
  pledgeComplete: 'action',

  navMenu: 'navigation',
  navTransition: 'navigation',
  navConfirm: 'navigation',

  uiPrimary: 'ui',
  uiSecondary: 'ui',
  uiToggle: 'ui',
  uiHover: 'ui',

  understandExpand: 'understand',
  understandCollapse: 'understand',
  understandCard: 'understand',
  understandComplete: 'understand',

  impactCategory: 'impact',
  impactLayer: 'impact',
  impactReveal: 'impact',

  actionSelect: 'action',
  actionComplete: 'action',
  actionReport: 'action',

  simScenario: 'simulator',
  simResponse: 'simulator',
  simOptimal: 'simulator',
  simTransition: 'simulator',
  simResult: 'simulator',

  quizSelect: 'quiz',
  quizNext: 'quiz',
  quizComplete: 'quiz',

  toolkitTap: 'toolkit',
  toolkitOpen: 'toolkit',
  toolkitComplete: 'toolkit',

  resourceSelect: 'resources',
  resourceOpen: 'resources',
  copyConfirm: 'resources'
};

export const SOUND_PRESETS: Record<SoundType, readonly SoundNote[]> = {
  // --- Legacy Compatibility & General UI ---
  click: [
    {
      waveform: 'sine',
      startFreq: 520,
      endFreq: 380,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.044,
      gain: 0.026,
      attack: 0.004,
      lowpassHz: 1450
    }
  ],
  uiPrimary: [
    {
      waveform: 'sine',
      startFreq: 698.46, // F5
      endFreq: 523.25, // C5
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.056,
      gain: 0.032,
      attack: 0.004,
      lowpassHz: 2100
    },
    {
      waveform: 'sine',
      startFreq: 349.23, // F4 warm body
      delay: 0,
      duration: 0.05,
      gain: 0.016,
      attack: 0.004,
      lowpassHz: 1200
    }
  ],
  uiSecondary: [
    {
      waveform: 'sine',
      startFreq: 440,
      endFreq: 330,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.042,
      gain: 0.022,
      attack: 0.004,
      lowpassHz: 1150
    }
  ],
  uiToggle: [
    {
      waveform: 'triangle',
      startFreq: 523.25,
      endFreq: 783.99,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.046,
      gain: 0.022,
      attack: 0.003,
      lowpassHz: 1500
    }
  ],
  uiHover: [
    {
      waveform: 'sine',
      startFreq: 987.77, // B5 whisper air tick
      endFreq: 880,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.022,
      gain: 0.009,
      attack: 0.003,
      lowpassHz: 1700
    }
  ],

  // --- Navigation ---
  navMenu: [
    {
      waveform: 'sine',
      startFreq: 622.25, // D#5
      endFreq: 493.88, // B4
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.042,
      gain: 0.024,
      attack: 0.004,
      lowpassHz: 1500
    }
  ],
  navTransition: [
    {
      waveform: 'sine',
      startFreq: 329.63, // E4
      endFreq: 493.88, // B4 smooth upward breath
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.12,
      gain: 0.026,
      attack: 0.012,
      lowpassHz: 1400
    },
    {
      waveform: 'triangle',
      startFreq: 659.25, // E5 soft air shimmer
      delay: 0.025,
      duration: 0.095,
      gain: 0.012,
      attack: 0.01,
      lowpassHz: 1600
    }
  ],
  navConfirm: [
    {
      waveform: 'sine',
      startFreq: 587.33, // D5
      delay: 0,
      duration: 0.065,
      gain: 0.026,
      attack: 0.004,
      lowpassHz: 1900
    },
    {
      waveform: 'sine',
      startFreq: 783.99, // G5
      delay: 0.045,
      duration: 0.095,
      gain: 0.028,
      attack: 0.004,
      lowpassHz: 2100
    }
  ],

  // --- Understanding Section ---
  flip: [
    {
      waveform: 'sine',
      startFreq: 293.66,
      endFreq: 440,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.075,
      gain: 0.024,
      attack: 0.006,
      lowpassHz: 1500
    }
  ],
  understandExpand: [
    {
      waveform: 'sine',
      startFreq: 293.66, // D4
      endFreq: 440, // A4 soft unfolding
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.09,
      gain: 0.026,
      attack: 0.008,
      lowpassHz: 1650
    },
    {
      waveform: 'sine',
      startFreq: 587.33, // D5 soft upper air
      delay: 0.035,
      duration: 0.075,
      gain: 0.015,
      attack: 0.006,
      lowpassHz: 1850
    }
  ],
  understandCollapse: [
    {
      waveform: 'sine',
      startFreq: 440,
      endFreq: 311.13, // D#4 soft folding
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.065,
      gain: 0.02,
      attack: 0.005,
      lowpassHz: 1250
    }
  ],
  understandCard: [
    {
      waveform: 'sine',
      startFreq: 493.88, // B4
      endFreq: 659.25, // E5
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.058,
      gain: 0.024,
      attack: 0.004,
      lowpassHz: 1700
    }
  ],
  understandComplete: [
    {
      waveform: 'triangle',
      startFreq: 392.0, // G4
      delay: 0,
      duration: 0.14,
      gain: 0.026,
      attack: 0.006,
      lowpassHz: 1600
    },
    {
      waveform: 'sine',
      startFreq: 493.88, // B4
      delay: 0.055,
      duration: 0.16,
      gain: 0.028,
      attack: 0.006,
      lowpassHz: 2000
    },
    {
      waveform: 'sine',
      startFreq: 587.33, // D5
      delay: 0.11,
      duration: 0.21,
      gain: 0.032,
      attack: 0.008,
      lowpassHz: 2200
    }
  ],

  // --- Impact Section ---
  impactCategory: [
    {
      waveform: 'sine',
      startFreq: 392.0, // G4
      endFreq: 523.25, // C5 warm interval
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.072,
      gain: 0.028,
      attack: 0.006,
      lowpassHz: 1450
    }
  ],
  impactLayer: [
    {
      waveform: 'sine',
      startFreq: 440, // A4
      delay: 0,
      duration: 0.085,
      gain: 0.024,
      attack: 0.006,
      lowpassHz: 1550
    },
    {
      waveform: 'triangle',
      startFreq: 659.25, // E5 subtle fifth
      delay: 0.018,
      duration: 0.08,
      gain: 0.015,
      attack: 0.006,
      lowpassHz: 1400
    }
  ],
  impactReveal: [
    {
      waveform: 'triangle',
      startFreq: 293.66, // D4
      delay: 0,
      duration: 0.18,
      gain: 0.026,
      attack: 0.01,
      lowpassHz: 1500
    },
    {
      waveform: 'sine',
      startFreq: 369.99, // F#4
      delay: 0.055,
      duration: 0.2,
      gain: 0.026,
      attack: 0.01,
      lowpassHz: 1850
    },
    {
      waveform: 'sine',
      startFreq: 440, // A4
      delay: 0.11,
      duration: 0.24,
      gain: 0.03,
      attack: 0.012,
      lowpassHz: 2100
    }
  ],

  // --- Take Action Section ---
  actionSelect: [
    {
      waveform: 'sine',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.05,
      gain: 0.025,
      attack: 0.004,
      lowpassHz: 1850
    },
    {
      waveform: 'sine',
      startFreq: 659.25, // E5 restrained step confirmation
      delay: 0.032,
      duration: 0.055,
      gain: 0.022,
      attack: 0.004,
      lowpassHz: 2000
    }
  ],
  actionComplete: [
    {
      waveform: 'triangle',
      startFreq: 349.23, // F4
      delay: 0,
      duration: 0.15,
      gain: 0.028,
      attack: 0.006,
      lowpassHz: 1700
    },
    {
      waveform: 'sine',
      startFreq: 440, // A4
      delay: 0.055,
      duration: 0.16,
      gain: 0.028,
      attack: 0.006,
      lowpassHz: 1900
    },
    {
      waveform: 'sine',
      startFreq: 523.25, // C5
      delay: 0.11,
      duration: 0.22,
      gain: 0.032,
      attack: 0.008,
      lowpassHz: 2200
    }
  ],
  actionReport: [
    {
      waveform: 'triangle',
      startFreq: 440, // A4
      delay: 0,
      duration: 0.09,
      gain: 0.026,
      attack: 0.005,
      lowpassHz: 1400
    },
    {
      waveform: 'sine',
      startFreq: 659.25, // E5 grounded confirmation
      delay: 0.048,
      duration: 0.12,
      gain: 0.028,
      attack: 0.005,
      lowpassHz: 1850
    }
  ],
  success: [
    {
      waveform: 'triangle',
      startFreq: 523.25,
      delay: 0,
      duration: 0.16,
      gain: 0.03,
      attack: 0.006,
      lowpassHz: 2000
    },
    {
      waveform: 'sine',
      startFreq: 659.25,
      delay: 0.06,
      duration: 0.18,
      gain: 0.032,
      attack: 0.006,
      lowpassHz: 2200
    },
    {
      waveform: 'sine',
      startFreq: 783.99,
      delay: 0.12,
      duration: 0.22,
      gain: 0.032,
      attack: 0.008,
      lowpassHz: 2400
    }
  ],
  // Warm celebratory chord arpeggio for completing and signing the Digital Pledge
  pledgeComplete: [
    {
      waveform: 'triangle',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.24,
      gain: 0.036,
      attack: 0.008,
      lowpassHz: 2200
    },
    {
      waveform: 'triangle',
      startFreq: 659.25, // E5
      delay: 0.065,
      duration: 0.24,
      gain: 0.036,
      attack: 0.008,
      lowpassHz: 2200
    },
    {
      waveform: 'triangle',
      startFreq: 783.99, // G5
      delay: 0.13,
      duration: 0.26,
      gain: 0.038,
      attack: 0.008,
      lowpassHz: 2400
    },
    {
      waveform: 'sine',
      startFreq: 1046.5, // C6
      delay: 0.195,
      duration: 0.36,
      gain: 0.04,
      attack: 0.01
    },
    {
      waveform: 'sine',
      startFreq: 1174.66, // D6 subtle upper shimmer
      delay: 0.25,
      duration: 0.34,
      gain: 0.02,
      attack: 0.01
    }
  ],

  // --- Simulator & 3D Showcase ---
  transform: [
    {
      waveform: 'sine',
      startFreq: 349.23,
      endFreq: 698.46,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.28,
      gain: 0.03,
      attack: 0.014,
      lowpassHz: 1850
    },
    {
      waveform: 'triangle',
      startFreq: 523.25,
      delay: 0.07,
      duration: 0.22,
      gain: 0.022,
      attack: 0.012,
      lowpassHz: 1650
    }
  ],
  notification: [
    {
      waveform: 'triangle',
      startFreq: 440,
      endFreq: 349.23,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.14,
      gain: 0.026,
      attack: 0.006,
      lowpassHz: 1050
    }
  ],
  simScenario: [
    {
      waveform: 'sine',
      startFreq: 493.88, // B4
      endFreq: 622.25, // D#5
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.068,
      gain: 0.026,
      attack: 0.005,
      lowpassHz: 1750
    }
  ],
  simResponse: [
    {
      waveform: 'sine',
      startFreq: 440, // A4 neutral reflective confirmation
      delay: 0,
      duration: 0.07,
      gain: 0.024,
      attack: 0.005,
      lowpassHz: 1500
    },
    {
      waveform: 'triangle',
      startFreq: 523.25, // C5
      delay: 0.045,
      duration: 0.09,
      gain: 0.022,
      attack: 0.005,
      lowpassHz: 1400
    }
  ],
  simOptimal: [
    {
      waveform: 'sine',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.08,
      gain: 0.028,
      attack: 0.005,
      lowpassHz: 1950
    },
    {
      waveform: 'sine',
      startFreq: 659.25, // E5
      delay: 0.045,
      duration: 0.11,
      gain: 0.03,
      attack: 0.005,
      lowpassHz: 2100
    },
    {
      waveform: 'sine',
      startFreq: 783.99, // G5
      delay: 0.09,
      duration: 0.14,
      gain: 0.026,
      attack: 0.006,
      lowpassHz: 2300
    }
  ],
  simTransition: [
    {
      waveform: 'sine',
      startFreq: 369.99, // F#4
      endFreq: 554.37, // C#5 smooth transition
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.105,
      gain: 0.024,
      attack: 0.008,
      lowpassHz: 1650
    }
  ],
  simResult: [
    {
      waveform: 'triangle',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.2,
      gain: 0.03,
      attack: 0.008,
      lowpassHz: 1850
    },
    {
      waveform: 'sine',
      startFreq: 659.25, // E5
      delay: 0.06,
      duration: 0.22,
      gain: 0.03,
      attack: 0.008,
      lowpassHz: 2050
    },
    {
      waveform: 'sine',
      startFreq: 987.77, // B5 thoughtful resolution
      delay: 0.12,
      duration: 0.28,
      gain: 0.028,
      attack: 0.01,
      lowpassHz: 2250
    }
  ],

  // --- Quiz ---
  quizSelect: [
    {
      waveform: 'sine',
      startFreq: 587.33, // D5
      endFreq: 523.25, // C5 soft selection tap
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.046,
      gain: 0.024,
      attack: 0.004,
      lowpassHz: 1650
    }
  ],
  // Subtle two-note ascending confirmation chime for correct quiz answers
  quizCorrect: [
    {
      waveform: 'sine',
      startFreq: 659.25, // E5
      delay: 0,
      duration: 0.11,
      gain: 0.032,
      attack: 0.005,
      lowpassHz: 2200
    },
    {
      waveform: 'sine',
      startFreq: 880, // A5
      delay: 0.065,
      duration: 0.16,
      gain: 0.038,
      attack: 0.005,
      lowpassHz: 2400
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
      attack: 0.006,
      lowpassHz: 900
    },
    {
      waveform: 'triangle',
      startFreq: 261.63, // C4
      delay: 0.075,
      duration: 0.17,
      gain: 0.024,
      attack: 0.006,
      lowpassHz: 750
    }
  ],
  quizNext: [
    {
      waveform: 'sine',
      startFreq: 440, // A4
      endFreq: 587.33, // D5
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.095,
      gain: 0.024,
      attack: 0.006,
      lowpassHz: 1750
    }
  ],
  quizComplete: [
    {
      waveform: 'triangle',
      startFreq: 392.0, // G4
      delay: 0,
      duration: 0.18,
      gain: 0.03,
      attack: 0.006,
      lowpassHz: 1900
    },
    {
      waveform: 'sine',
      startFreq: 493.88, // B4
      delay: 0.06,
      duration: 0.2,
      gain: 0.03,
      attack: 0.006,
      lowpassHz: 2100
    },
    {
      waveform: 'sine',
      startFreq: 587.33, // D5
      delay: 0.12,
      duration: 0.24,
      gain: 0.032,
      attack: 0.008,
      lowpassHz: 2300
    },
    {
      waveform: 'sine',
      startFreq: 783.99, // G5
      delay: 0.18,
      duration: 0.3,
      gain: 0.034,
      attack: 0.01,
      lowpassHz: 2450
    }
  ],

  // --- Toolkit ---
  toolkitTap: [
    {
      waveform: 'sine',
      startFreq: 698.46, // F5 crisp checklist click
      endFreq: 587.33,
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.042,
      gain: 0.024,
      attack: 0.003,
      lowpassHz: 1650
    }
  ],
  toolkitOpen: [
    {
      waveform: 'sine',
      startFreq: 392.0, // G4
      endFreq: 523.25, // C5 soft panel activation
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.075,
      gain: 0.026,
      attack: 0.006,
      lowpassHz: 1700
    }
  ],
  toolkitComplete: [
    {
      waveform: 'sine',
      startFreq: 523.25, // C5
      delay: 0,
      duration: 0.14,
      gain: 0.028,
      attack: 0.005,
      lowpassHz: 2000
    },
    {
      waveform: 'sine',
      startFreq: 659.25, // E5
      delay: 0.055,
      duration: 0.16,
      gain: 0.03,
      attack: 0.005,
      lowpassHz: 2200
    },
    {
      waveform: 'sine',
      startFreq: 783.99, // G5
      delay: 0.11,
      duration: 0.21,
      gain: 0.032,
      attack: 0.006,
      lowpassHz: 2300
    }
  ],

  // --- Resources & Clipboard ---
  resourceSelect: [
    {
      waveform: 'sine',
      startFreq: 466.16, // A#4
      endFreq: 587.33, // D5 clean tab switch
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.055,
      gain: 0.024,
      attack: 0.004,
      lowpassHz: 1600
    }
  ],
  resourceOpen: [
    {
      waveform: 'sine',
      startFreq: 440, // A4
      endFreq: 659.25, // E5 clean external portal glide
      freqRamp: 'exponential',
      delay: 0,
      duration: 0.095,
      gain: 0.024,
      attack: 0.006,
      lowpassHz: 1750
    }
  ],
  copyConfirm: [
    {
      waveform: 'sine',
      startFreq: 783.99, // G5
      delay: 0,
      duration: 0.06,
      gain: 0.026,
      attack: 0.004,
      lowpassHz: 2300
    },
    {
      waveform: 'sine',
      startFreq: 1046.5, // C6 crisp short two-tone confirm
      delay: 0.045,
      duration: 0.09,
      gain: 0.028,
      attack: 0.004,
      lowpassHz: 2500
    }
  ]
};

export const SOUND_COOLDOWN_MS: Partial<Record<SoundType, number>> = {
  uiHover: 180,
  click: 45,
  uiPrimary: 50,
  uiSecondary: 50,
  uiToggle: 45,
  navMenu: 45
};

export function getSoundPreset(type: SoundType): readonly SoundNote[] {
  return SOUND_PRESETS[type];
}

export function getSoundCategory(type: SoundType): SoundCategory {
  return SOUND_CATEGORIES[type];
}

interface ActiveVoice {
  osc: OscillatorNode;
  gain: GainNode;
  endTime: number;
}

let audioCtx: AudioContext | null = null;
let isMuted = false;
let masterVolume = 1;
let preloadedReady = false;
let gesturePrimedInstalled = false;
const activeVoicesByCtx = new WeakMap<AudioContext, ActiveVoice[]>();
const lastPlayedAtMap = new Map<SoundType, number>();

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

/**
 * Installs a passive one-time listener to unlock Web Audio on first user gesture
 * (keyboard/pointer) without ever playing sound on initial load.
 */
export function primeAudioOnFirstGesture(): void {
  if (typeof window === 'undefined' || gesturePrimedInstalled) return;
  gesturePrimedInstalled = true;

  const unlock = () => {
    if (!isMuted) {
      getAudioContext();
      preloadedReady = true;
    }
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };

  window.addEventListener('pointerdown', unlock, { passive: true, once: true });
  window.addEventListener('keydown', unlock, { passive: true, once: true });
}

export function preloadSounds(): boolean {
  preloadedReady = Object.keys(SOUND_PRESETS).length > 0;
  return preloadedReady;
}

export function toggleAudioMute(): boolean {
  isMuted = !isMuted;
  if (isMuted && audioCtx) {
    fadeOutActiveVoices(audioCtx, audioCtx.currentTime);
  }
  return isMuted;
}

export function getAudioMuted(): boolean {
  return isMuted;
}

export function setAudioMuted(muted: boolean): void {
  isMuted = muted;
  if (isMuted && audioCtx) {
    fadeOutActiveVoices(audioCtx, audioCtx.currentTime);
  }
}

export function getAudioVolume(): number {
  return masterVolume;
}

export function setAudioVolume(volume: number): number {
  const clamped = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 1;
  masterVolume = clamped;
  return masterVolume;
}

export function resetAudioCooldowns(): void {
  lastPlayedAtMap.clear();
}

function fadeOutActiveVoices(ctx: AudioContext, now: number): void {
  const voices = activeVoicesByCtx.get(ctx);
  if (!voices || voices.length === 0) return;

  for (const voice of voices) {
    if (voice.endTime <= now) continue;
    try {
      const gainParam = voice.gain.gain as AudioParam & {
        cancelScheduledValues?: (t: number) => void;
        linearRampToValueAtTime?: (v: number, t: number) => void;
      };
      if (typeof gainParam.cancelScheduledValues === 'function') {
        gainParam.cancelScheduledValues(now);
      }
      if (typeof gainParam.linearRampToValueAtTime === 'function') {
        gainParam.linearRampToValueAtTime(0.0001, now + 0.015);
      } else {
        gainParam.exponentialRampToValueAtTime(0.0001, now + 0.015);
      }
      if (typeof voice.osc.stop === 'function') {
        voice.osc.stop(now + 0.018);
      }
    } catch {
      // Safe no-op if oscillator already ended
    }
  }
  activeVoicesByCtx.set(ctx, []);
}

export interface PlaySoundOptions {
  nowMs?: number;
  ignoreCooldown?: boolean;
  preventOverlap?: boolean;
}

export function playSound(
  type: SoundType,
  ctxOverride?: AudioContext | null,
  options?: PlaySoundOptions
): boolean {
  if (isMuted || masterVolume <= 0) return false;

  const cooldownMs = SOUND_COOLDOWN_MS[type] ?? (ctxOverride ? 0 : 28);
  const nowMs =
    options?.nowMs ??
    (typeof performance !== 'undefined' ? performance.now() : Date.now());

  if (!options?.ignoreCooldown && cooldownMs > 0) {
    const prevMs = lastPlayedAtMap.get(type);
    if (prevMs !== undefined && nowMs - prevMs < cooldownMs) {
      return false;
    }
  }
  lastPlayedAtMap.set(type, nowMs);

  const ctx = ctxOverride !== undefined ? ctxOverride : getAudioContext();
  if (!ctx) return false;

  const preset = getSoundPreset(type);
  const now = ctx.currentTime;

  // Fade out any lingering active voice on real contexts (or when requested)
  // so sounds never collide or stack muddily.
  if (options?.preventOverlap ?? (ctxOverride === undefined)) {
    fadeOutActiveVoices(ctx, now);
  }

  const nextVoices: ActiveVoice[] = [];

  try {
    preset.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + note.delay;
      const stopAt = startAt + note.duration;
      const targetGain = Math.max(0.0002, note.gain * masterVolume);
      const attackSec = note.attack ? Math.min(note.attack, note.duration * 0.35) : 0;

      osc.type = note.waveform;
      osc.frequency.setValueAtTime(note.startFreq, startAt);

      if (note.endFreq !== undefined) {
        if (note.freqRamp === 'step') {
          osc.frequency.setValueAtTime(
            note.endFreq,
            startAt + Math.min(0.08, note.duration * 0.5)
          );
        } else {
          osc.frequency.exponentialRampToValueAtTime(note.endFreq, stopAt);
        }
      }

      const gainParam = gain.gain as AudioParam & {
        linearRampToValueAtTime?: (v: number, t: number) => void;
      };
      if (attackSec > 0 && typeof gainParam.linearRampToValueAtTime === 'function') {
        gain.gain.setValueAtTime(0.0001, startAt);
        gainParam.linearRampToValueAtTime(targetGain, startAt + attackSec);
      } else {
        gain.gain.setValueAtTime(targetGain, startAt);
      }
      gain.gain.exponentialRampToValueAtTime(0.0005, stopAt);

      if (note.lowpassHz && typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(note.lowpassHz, startAt);
        if (note.filterQ && filter.Q && typeof filter.Q.setValueAtTime === 'function') {
          filter.Q.setValueAtTime(note.filterQ, startAt);
        }
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }

      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(stopAt);
      nextVoices.push({ osc, gain, endTime: stopAt });
    });

    const existing = activeVoicesByCtx.get(ctx) ?? [];
    activeVoicesByCtx.set(ctx, existing.filter((v) => v.endTime > now).concat(nextVoices));
    return true;
  } catch {
    // Ignore audio autoplay restrictions
    return false;
  }
}
