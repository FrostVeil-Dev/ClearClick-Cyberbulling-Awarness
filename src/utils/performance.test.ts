import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectRecommendedPerformanceMode,
  getPerformanceBudgets,
  isSoftwareGpuString,
  parsePerformancePreference,
  resolveEffectivePerformanceMode
} from './performance';

test('parsePerformancePreference accepts valid modes and defaults unknown inputs to auto', () => {
  assert.equal(parsePerformancePreference('high'), 'high');
  assert.equal(parsePerformancePreference('BALANCED'), 'balanced');
  assert.equal(parsePerformancePreference('Low'), 'low');
  assert.equal(parsePerformancePreference('auto'), 'auto');
  assert.equal(parsePerformancePreference('invalid'), 'auto');
  assert.equal(parsePerformancePreference(null), 'auto');
});

test('detectRecommendedPerformanceMode classifies weak, balanced, and capable devices accurately', () => {
  // High-end desktop GPU
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 8,
      deviceMemory: 16,
      webglSupported: true,
      isSoftwareGl: false,
      prefersReducedMotion: false
    }),
    'high'
  );

  // Mid-range laptop (4 cores / 4GB RAM) -> Balanced
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 4,
      deviceMemory: 4,
      webglSupported: true,
      isSoftwareGl: false
    }),
    'balanced'
  );

  // Software WebGL on >=6 core system -> Balanced (renders 3D safely via afterDraw)
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      webglSupported: true,
      isSoftwareGl: true
    }),
    'balanced'
  );

  // Weak dual-core or <=2GB RAM -> Low
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 2,
      deviceMemory: 8,
      webglSupported: true,
      isSoftwareGl: false
    }),
    'low'
  );
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 8,
      deviceMemory: 2,
      webglSupported: true,
      isSoftwareGl: false
    }),
    'low'
  );

  // Reduced motion, Save-Data, or no WebGL -> Low
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 16,
      deviceMemory: 32,
      prefersReducedMotion: true,
      webglSupported: true
    }),
    'low'
  );
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      saveData: true,
      webglSupported: true
    }),
    'low'
  );
  assert.equal(
    detectRecommendedPerformanceMode({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      webglSupported: false
    }),
    'low'
  );
});

test('isSoftwareGpuString detects software WebGL renderers without false positives', () => {
  assert.equal(isSoftwareGpuString('Google SwiftShader (ANGLE)'), true);
  assert.equal(isSoftwareGpuString('llvmpipe (LLVM 15.0.7, 256 bits)'), true);
  assert.equal(isSoftwareGpuString('ANGLE (NVIDIA GeForce RTX 3060 Direct3D11)'), false);
});

test('resolveEffectivePerformanceMode respects explicit user preference and auto recommendation', () => {
  assert.equal(resolveEffectivePerformanceMode('auto', 'balanced'), 'balanced');
  assert.equal(resolveEffectivePerformanceMode('high', 'low'), 'high');
  assert.equal(resolveEffectivePerformanceMode('low', 'high'), 'low');
});

test('getPerformanceBudgets enforces progressively lighter budgets from high to balanced to low', () => {
  const high = getPerformanceBudgets('high');
  const balanced = getPerformanceBudgets('balanced');
  const low = getPerformanceBudgets('low');

  assert.equal(high.enable3DPhone, true);
  assert.equal(balanced.enable3DPhone, true);
  assert.equal(low.enable3DPhone, false);

  assert.ok(high.maxDpr > balanced.maxDpr);
  assert.ok(balanced.maxDpr > low.maxDpr);
  assert.ok(high.particleCount > balanced.particleCount);
  assert.equal(low.particleCount, 0);

  assert.equal(high.enableBackdropBlur, true);
  assert.equal(balanced.enableBackdropBlur, false);
  assert.equal(low.enableBackdropBlur, false);
  assert.equal(low.enableParticles, false);
  assert.equal(low.enableCardTilt, false);
});
