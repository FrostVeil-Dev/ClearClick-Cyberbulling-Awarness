import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAudioMuted,
  getSoundPreset,
  playSound,
  setAudioMuted,
  toggleAudioMute
} from './audio';

interface ScheduledOsc {
  type: OscillatorType;
  startAt: number;
  stopAt: number;
  freqs: number[];
  gains: number[];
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
        gains: []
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
        connect() {},
        start(t: number) {
          entry.startAt = t;
        },
        stop(t: number) {
          entry.stopAt = t;
        }
      };
    },
    createGain() {
      return {
        gain: {
          setValueAtTime(v: number) {
            const last = scheduled[scheduled.length - 1];
            if (last) last.gains.push(v);
          },
          exponentialRampToValueAtTime(v: number) {
            const last = scheduled[scheduled.length - 1];
            if (last) last.gains.push(v);
          }
        },
        connect() {}
      };
    },
    createBiquadFilter() {
      return {
        type: 'lowpass',
        frequency: { setValueAtTime() {} },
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
