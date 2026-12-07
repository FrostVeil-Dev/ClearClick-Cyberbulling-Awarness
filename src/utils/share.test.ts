import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPlatformShareUrl,
  formatCertificateClipboardText,
  PledgeCertificateSummary
} from './share';

test('buildPlatformShareUrl returns a clean canonical direct platform URL', () => {
  assert.equal(
    buildPlatformShareUrl('https://clearclick.example.org/', '/'),
    'https://clearclick.example.org/'
  );
  assert.equal(
    buildPlatformShareUrl('https://clearclick.example.org', '/awareness'),
    'https://clearclick.example.org/awareness'
  );
  assert.equal(
    buildPlatformShareUrl('http://localhost:3000', ''),
    'http://localhost:3000/'
  );
});

test('formatCertificateClipboardText includes recipient, date, commitments, and #pledge link', () => {
  const cert: PledgeCertificateSummary = {
    recipientName: 'Jordan',
    theme: 'emerald',
    commitmentCount: 4,
    commitments: [
      'I will think carefully before commenting.',
      'I will never forward embarrassing media.',
      'I will speak up for targets of harassment.',
      'I will report hateful behavior promptly.'
    ],
    confirmedAtIso: '2026-11-30T18:00:00.000Z',
    confirmedDateLabel: 'November 30, 2026',
    certificateId: 'CC-2026-A1B2C3'
  };

  const text = formatCertificateClipboardText(cert, 'https://clearclick.example.org/#resources');
  assert.match(text, /CLEARCLICK · DIGITAL RESPECT PLEDGE CERTIFICATE/);
  assert.match(text, /Issued to: Jordan/);
  assert.match(text, /Credential ID: CC-2026-A1B2C3/);
  assert.match(text, /November 30, 2026 \(4 commitments signed\)/);
  assert.match(text, /• I will think carefully before commenting\./);
  assert.match(text, /https:\/\/clearclick\.example\.org\/#pledge$/);
});

test('formatCertificateClipboardText falls back cleanly when recipient name is blank and summarizes >5 commitments', () => {
  const cert: PledgeCertificateSummary = {
    recipientName: '   ',
    theme: 'cyan',
    commitmentCount: 7,
    commitments: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7'],
    confirmedAtIso: '2026-11-30T18:00:00.000Z',
    confirmedDateLabel: 'November 30, 2026'
  };

  const text = formatCertificateClipboardText(cert, 'http://localhost:3000/');
  assert.match(text, /Issued to: A Mindful Digital Citizen/);
  assert.match(text, /\+2 additional commitments/);
});
