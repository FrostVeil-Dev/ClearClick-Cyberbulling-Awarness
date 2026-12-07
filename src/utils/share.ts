export type CertificateTheme = 'cyan' | 'violet' | 'emerald';

export interface PledgeCertificateSummary {
  recipientName: string;
  theme: CertificateTheme;
  commitmentCount: number;
  commitments: string[];
  confirmedAtIso: string;
  confirmedDateLabel: string;
  certificateId?: string;
}

/**
 * Produces a clean canonical direct URL to the CLEARCLICK platform,
 * stripping transient hashes or internal query flags.
 */
export function buildPlatformShareUrl(
  origin: string,
  pathname: string = '/'
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = pathname && pathname !== '/' ? pathname : '/';
  return `${cleanOrigin}${normalizedPath}`;
}

/**
 * Formats a shareable plain-text completion certificate summary from the
 * Digital Pledge section along with the direct link to the pledge section.
 */
export function formatCertificateClipboardText(
  certificate: PledgeCertificateSummary,
  platformUrl: string
): string {
  const recipient = certificate.recipientName.trim() || 'A Mindful Digital Citizen';
  const baseUrl = platformUrl.replace(/#.*$/, '');
  const pledgeLink = `${baseUrl}#pledge`;

  const selectedLines = certificate.commitments
    .slice(0, 5)
    .map((line) => `• ${line}`)
    .join('\n');

  const remainingCount = Math.max(0, certificate.commitments.length - 5);
  const extraLine =
    remainingCount > 0 ? `\n• +${remainingCount} additional commitment${remainingCount === 1 ? '' : 's'}` : '';

  return [
    'CLEARCLICK · DIGITAL RESPECT PLEDGE CERTIFICATE',
    `Issued to: ${recipient}`,
    certificate.certificateId ? `Credential ID: ${certificate.certificateId}` : '',
    `Confirmed on: ${certificate.confirmedDateLabel} (${certificate.commitmentCount} commitments signed)`,
    '“I Choose Kindness. I Choose Respect. I Choose Responsibility.”',
    selectedLines ? `\nCommitments:\n${selectedLines}${extraLine}` : '',
    `\nTake the pledge at CLEARCLICK: ${pledgeLink}`
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Copies plain text to the user's clipboard using the modern Clipboard API
 * with an off-screen textarea execCommand fallback.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea selection copy
    }
  }

  if (typeof document === 'undefined' || !document.body) {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }

  return copied;
}
