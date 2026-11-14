import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMERA_PRESETS,
  CHASSIS_FINISHES,
  HARDWARE_HOTSPOTS,
  PHONE_SCENARIOS,
  clampExplodeFactor,
  getCameraPresetById,
  getFinishById,
  getHotspotById,
  getStageVisualProfile,
} from './scenarios';

test('PHONE_SCENARIOS include distinct hurtful, escalated, and supportive stages', () => {
  assert.equal(PHONE_SCENARIOS.length, 3);
  for (const scenario of PHONE_SCENARIOS) {
    assert.ok(scenario.hurtful.impactScore < scenario.supportive.impactScore);
    assert.ok(scenario.escalated.impactScore < scenario.hurtful.impactScore);
    assert.ok(scenario.escalated.replyLine && scenario.escalated.replyLine.length > 0);
  }
});

test('clampExplodeFactor bounds values between 0 and 1 safely', () => {
  assert.equal(clampExplodeFactor(-0.5), 0);
  assert.equal(clampExplodeFactor(0.42), 0.42);
  assert.equal(clampExplodeFactor(2.4), 1);
  assert.equal(clampExplodeFactor(Number.NaN), 0);
});

test('finish, camera preset, and hotspot lookup helpers return valid defaults', () => {
  assert.equal(getFinishById('cyber-cyan').id, 'cyber-cyan');
  assert.equal(getFinishById('obsidian').swatchHex, CHASSIS_FINISHES[0].swatchHex);

  assert.equal(getCameraPresetById('rear-optics').id, 'rear-optics');
  assert.equal(getCameraPresetById('exploded').defaultExplode, 1);
  assert.ok(CAMERA_PRESETS.length >= 5);

  assert.equal(getHotspotById(null), null);
  const coreHotspot = getHotspotById('shield-core');
  assert.ok(coreHotspot);
  assert.equal(coreHotspot?.cameraPreset, 'exploded');
  assert.equal(HARDWARE_HOTSPOTS.length, 3);
});

test('getStageVisualProfile returns distinct visual profiles per story stage', () => {
  const hurtful = getStageVisualProfile('hurtful');
  const escalated = getStageVisualProfile('escalated');
  const supportive = getStageVisualProfile('supportive');

  assert.notEqual(hurtful.accentHex, supportive.accentHex);
  assert.notEqual(escalated.accentHex, supportive.accentHex);
  assert.ok(supportive.ringIntensity > hurtful.ringIntensity);
});
