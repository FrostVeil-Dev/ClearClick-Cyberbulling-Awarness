import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAudioMuted,
  getAudioVolume,
  getSoundCategory,
  getSoundPreset,
  playSound,
  preloadSounds,
  resetAudioCooldowns,
  setAudioMuted,
  setAudioVolume,
  SOUND_CATEGORIES,
  SOUND_COOLDOWN_MS,
  SOUND_PRESETS,
  SoundCategory,
  SoundType,
  toggleAudioMute
} from './audio';

interface ScheduledOsc {
  type: OscillatorType;
  startAt: number;
  stopAt: number;
  freqs: number[];
  gains: number[];
  stoppedEarlyAt: number[];
  cancelledAt: number[];
  filtered: boolean;
}

function createMockAudioContext() {
  const scheduled: ScheduledOsc[] = [];
  const ctx = {
    currentTime: 10,
    state: 'running',
    destination: {},
    createOscillator() {
      const entry: ScheduledOsc = {
        type: 'sine',
        startAt: 0,
        stopAt: 0,
        freqs: [],
        gains: [],
        stoppedEarlyAt: [],
        cancelledAt: [],
        filtered: false
      };
      scheduled.push(entry);
      return {
        set type(val: OscillatorType) {
          entry.type = val;
        },
        get type() {
          return entry.type;
        },
        frequency: {
          setValueAtTime(freq: number) {
            entry.freqs.push(freq);
          },
          exponentialRampToValueAtTime(freq: number) {
            entry.freqs.push(freq);
          }
        },
        connect(node: { __isFilter?: boolean }) {
          if (node && node.__isFilter) {
            entry.filtered = true;
          }
        },
        start(t: number) {
          entry.startAt = t;
        },
        stop(t: number) {
          if (entry.stopAt === 0) {
            entry.stopAt = t;
          } else {
            entry.stoppedEarlyAt.push(t);
          }
        }
      };
    },
    createGain() {
      const targetEntry = scheduled[scheduled.length - 1];
      return {
        gain: {
          setValueAtTime(v: number) {
            if (targetEntry) targetEntry.gains.push(v);
          },
          linearRampToValueAtTime(v: number) {
            if (targetEntry) targetEntry.gains.push(v);
          },
          exponentialRampToValueAtTime(v: number) {
            if (targetEntry) targetEntry.gains.push(v);
          },
          cancelScheduledValues(t: number) {
            if (targetEntry) targetEntry.cancelledAt.push(t);
          }
        },
        connect() {}
      };
    },
    createBiquadFilter() {
      return {
        __isFilter: true,
        type: 'lowpass',
        frequency: { setValueAtTime() {} },
        Q: { setValueAtTime() {} },
        connect() {}
      };
    }
  };
  return { ctx: ctx as unknown as AudioContext, scheduled };
}

test('quizCorrect, quizIncorrect, and pledgeComplete presets define distinct subtle frequency curves', () => {
  const correct = getSoundPreset('quizCorrect');
  assert.equal(correct.length, 2);
  assert.ok(correct[1].startFreq > correct[0].startFreq, 'quizCorrect should ascend');
  assert.ok(correct.every((n) => n.gain <= 0.05), 'quizCorrect should stay subtle');

  const incorrect = getSoundPreset('quizIncorrect');
  assert.equal(incorrect.length, 2);
  assert.ok(incorrect[1].startFreq < incorrect[0].startFreq, 'quizIncorrect should descend');
  assert.ok(incorrect.every((n) => n.gain <= 0.05), 'quizIncorrect should stay subtle');

  const pledge = getSoundPreset('pledgeComplete');
  assert.ok(pledge.length >= 4);
  assert.ok(pledge[pledge.length - 1].startFreq > pledge[0].startFreq);
  assert.ok(pledge.every((n) => n.gain <= 0.05), 'pledgeComplete should stay balanced');
});

test('playSound schedules notes via AudioContext and respects mute state', () => {
  setAudioMuted(false);
  setAudioVolume(1);
  resetAudioCooldowns();
  assert.equal(getAudioMuted(), false);

  const { ctx, scheduled } = createMockAudioContext();
  playSound('quizCorrect', ctx);
  assert.equal(scheduled.length, 2);
  assert.equal(scheduled[0].freqs[0], 659.25);
  assert.equal(scheduled[1].freqs[0], 880);

  playSound('quizIncorrect', ctx);
  assert.equal(scheduled.length, 4);
  assert.equal(scheduled[2].freqs[0], 329.63);
  assert.equal(scheduled[3].freqs[0], 261.63);

  playSound('pledgeComplete', ctx);
  assert.equal(scheduled.length, 9);

  assert.equal(toggleAudioMute(), true);
  playSound('pledgeComplete', ctx);
  assert.equal(scheduled.length, 9, 'muted state must suppress sound scheduling');

  setAudioMuted(false);
});

test('all 9 categories have distinct, clean, short, non-arcade presets', () => {
  const expectedCategories: SoundCategory[] = [
    'navigation',
    'ui',
    'understand',
    'impact',
    'action',
    'simulator',
    'quiz',
    'toolkit',
    'resources'
  ];

  const seenCategories = new Set(Object.values(SOUND_CATEGORIES));
  for (const cat of expectedCategories) {
    assert.ok(seenCategories.has(cat), `Missing sound category: ${cat}`);
  }

  for (const [soundKey, notes] of Object.entries(SOUND_PRESETS) as [
    SoundType,
    readonly import('./audio').SoundNote[]
  ][]) {
    assert.ok(notes.length >= 1, `${soundKey} must have at least 1 note`);
    assert.ok(getSoundCategory(soundKey), `${soundKey} must map to a category`);

    for (const note of notes) {
      assert.ok(
        note.waveform === 'sine' || note.waveform === 'triangle',
        `${soundKey} uses harsh waveform ${note.waveform}`
      );
      assert.ok(note.gain > 0 && note.gain <= 0.05, `${soundKey} gain ${note.gain} out of subtle bounds`);
      assert.ok(
        note.delay + note.duration <= 0.65,
        `${soundKey} total span too long (${note.delay + note.duration}s)`
      );
    }
  }

  // Distinct signature check between section categories
  assert.notEqual(
    getSoundPreset('navMenu')[0].startFreq,
    getSoundPreset('toolkitTap')[0].startFreq
  );
  assert.notEqual(
    getSoundPreset('understandExpand')[0].startFreq,
    getSoundPreset('impactCategory')[0].startFreq
  );
  assert.notEqual(
    getSoundPreset('simOptimal')[0].startFreq,
    getSoundPreset('copyConfirm')[0].startFreq
  );
});

test('cooldown throttling suppresses rapid uiHover spam without blocking spaced hovers', () => {
  setAudioMuted(false);
  setAudioVolume(1);
  resetAudioCooldowns();

  const { ctx, scheduled } = createMockAudioContext();
  const hoverCooldown = SOUND_COOLDOWN_MS.uiHover ?? 180;

  assert.equal(playSound('uiHover', ctx, { nowMs: 1000 }), true);
  assert.equal(scheduled.length, 1);

  assert.equal(playSound('uiHover', ctx, { nowMs: 1000 + hoverCooldown - 20 }), false);
  assert.equal(scheduled.length, 1, 'rapid repeat hover should be suppressed');

  assert.equal(playSound('uiHover', ctx, { nowMs: 1000 + hoverCooldown + 10 }), true);
  assert.equal(scheduled.length, 2, 'spaced hover should play again');
});

test('master volume clamps [0, 1], scales gain proportionally, and 0 suppresses audio', () => {
  setAudioMuted(false);
  resetAudioCooldowns();

  assert.equal(setAudioVolume(1.8), 1);
  assert.equal(setAudioVolume(-0.4), 0);
  assert.equal(getAudioVolume(), 0);

  const { ctx, scheduled } = createMockAudioContext();
  assert.equal(playSound('navConfirm', ctx, { nowMs: 5000 }), false);
  assert.equal(scheduled.length, 0, 'volume 0 should suppress scheduling');

  assert.equal(setAudioVolume(0.5), 0.5);
  assert.equal(playSound('navConfirm', ctx, { nowMs: 5100 }), true);
  const fullGain = getSoundPreset('navConfirm')[0].gain;
  // linearRampToValueAtTime receives targetGain = note.gain * 0.5
  assert.ok(
    Math.abs(scheduled[0].gains[1] - fullGain * 0.5) < 0.0001,
    'scheduled peak gain should match 50% volume'
  );

  setAudioVolume(1);
});

test('preventOverlap cleanly fades out active voices before playing the next cue', () => {
  setAudioMuted(false);
  setAudioVolume(1);
  resetAudioCooldowns();

  const { ctx, scheduled } = createMockAudioContext();
  assert.equal(preloadSounds(), true);

  assert.equal(playSound('understandComplete', ctx, { nowMs: 2000, preventOverlap: true }), true);
  assert.equal(scheduled.length, 3);

  assert.equal(playSound('actionSelect', ctx, { nowMs: 2050, preventOverlap: true }), true);
  assert.equal(scheduled.length, 5);
  assert.ok(
    scheduled[0].cancelledAt.length > 0 && scheduled[0].stoppedEarlyAt.length > 0,
    'previous lingering voice should be faded and stopped before new sound starts'
  );
});
