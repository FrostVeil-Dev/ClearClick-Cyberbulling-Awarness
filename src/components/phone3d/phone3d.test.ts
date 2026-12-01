import test from 'node:test';
import assert from 'node:assert/strict';
import * as scenariosModule from './scenarios';

const {
  CHASSIS_FINISHES,
  DEFAULT_SHOWCASE_CAMERA,
  PHONE_SCENARIOS,
  getFinishById,
  getStageVisualProfile,
} = scenariosModule;

test('PHONE_SCENARIOS include distinct hurtful, escalated, and supportive stages using neutral Person labels', () => {
  assert.equal(PHONE_SCENARIOS.length, 3);
  for (const scenario of PHONE_SCENARIOS) {
    assert.ok(scenario.hurtful.impactScore < scenario.supportive.impactScore);
    assert.ok(scenario.escalated.impactScore < scenario.hurtful.impactScore);
    assert.ok(scenario.escalated.replyLine && scenario.escalated.replyLine.length > 0);
    assert.match(scenario.hurtful.sender, /^Person \d+/);
    assert.match(scenario.escalated.sender, /^Person \d+/);
    assert.match(scenario.supportive.sender, /^Person \d+/);
  }
});

test('finish lookup and default showcase camera omit removed camera angle and inspect features', () => {
  assert.equal(getFinishById('cyber-cyan').id, 'cyber-cyan');
  assert.equal(getFinishById('obsidian').swatchHex, CHASSIS_FINISHES[0].swatchHex);
  assert.equal(DEFAULT_SHOWCASE_CAMERA.position.length, 3);
  assert.equal(DEFAULT_SHOWCASE_CAMERA.target.length, 3);
  assert.equal('CAMERA_PRESETS' in scenariosModule, false);
  assert.equal('HARDWARE_HOTSPOTS' in scenariosModule, false);
});

test('getStageVisualProfile returns distinct visual profiles per story stage', () => {
  const hurtful = getStageVisualProfile('hurtful');
  const escalated = getStageVisualProfile('escalated');
  const supportive = getStageVisualProfile('supportive');

  assert.notEqual(hurtful.accentHex, supportive.accentHex);
  assert.notEqual(escalated.accentHex, supportive.accentHex);
  assert.ok(supportive.ringIntensity > hurtful.ringIntensity);
});
