import test from 'node:test';
import assert from 'node:assert/strict';
import { deriveDynamicSignature, extractInitials } from './signature';

test('extractInitials returns normalized initials and CC fallback when blank', () => {
  assert.equal(extractInitials(''), 'CC');
  assert.equal(extractInitials('   '), 'CC');
  assert.equal(extractInitials('Jordan Alvarez'), 'JA');
  assert.equal(extractInitials('  Maya  K.  Patel  '), 'MP');
  assert.equal(extractInitials('Aarav'), 'AA');
});

test('deriveDynamicSignature reflects empty placeholder state cleanly', () => {
  const sig = deriveDynamicSignature('   ');
  assert.equal(sig.isPlaceholder, true);
  assert.equal(sig.signedName, 'Your Name Here');
  assert.equal(sig.signatureMark, 'Your Signature');
  assert.equal(sig.initials, 'CC');
  assert.ok(sig.flourishSvgPath.startsWith('M12 '));
});

test('deriveDynamicSignature produces deterministic, name-specific signatory flourish', () => {
  const sigA1 = deriveDynamicSignature('  Jordan   Alvarez ');
  const sigA2 = deriveDynamicSignature('Jordan Alvarez');
  const sigB = deriveDynamicSignature('Priya Nair');

  assert.equal(sigA1.isPlaceholder, false);
  assert.equal(sigA1.signedName, 'Jordan Alvarez');
  assert.equal(sigA1.signatureMark, 'Jordan Alvarez');
  assert.equal(sigA1.initials, 'JA');
  assert.deepEqual(sigA1, sigA2);
  assert.notEqual(sigA1.flourishSvgPath, sigB.flourishSvgPath);
  assert.ok(sigA1.tiltDeg <= -1 && sigA1.tiltDeg >= -3);
});
