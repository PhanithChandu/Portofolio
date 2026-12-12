import type { CropOption, PortfolioProject, ProjectCategory } from '../data/portfolioData';

export interface KnapsackResult {
  selectedCrops: CropOption[];
  totalCost: number;
  totalYield: number;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Greedy 0/1 heuristic: sorts crops by highest yield-to-cost ratio
 * and selects greedily while remaining resource capacity permits.
 */
export function solveKnapsackGreedy(
  crops: CropOption[],
  capacity: number
): KnapsackResult {
  const safeCapacity = Math.max(0, Math.floor(capacity));
  const sorted = [...crops].sort((a, b) => {
    const ratioDiff = b.expectedYield / b.resourceCost - a.expectedYield / a.resourceCost;
    if (Math.abs(ratioDiff) > 1e-9) {
      return ratioDiff;
    }
    return b.expectedYield - a.expectedYield;
  });

  const selectedCrops: CropOption[] = [];
  let totalCost = 0;
  let totalYield = 0;

  for (const crop of sorted) {
    if (totalCost + crop.resourceCost <= safeCapacity) {
      selectedCrops.push(crop);
      totalCost += crop.resourceCost;
      totalYield += crop.expectedYield;
    }
  }

  return { selectedCrops, totalCost, totalYield };
}

/**
 * Dynamic Programming 0/1 Knapsack solver: guarantees globally optimal
 * expected yield for the given integer resource capacity.
 */
export function solveKnapsackDP(
  crops: CropOption[],
  capacity: number
): KnapsackResult {
  const safeCapacity = Math.max(0, Math.floor(capacity));
  const n = crops.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array<number>(safeCapacity + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    const crop = crops[i - 1];
    for (let w = 0; w <= safeCapacity; w++) {
      if (crop.resourceCost <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          dp[i - 1][w - crop.resourceCost] + crop.expectedYield
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  const selectedCrops: CropOption[] = [];
  let remaining = safeCapacity;
  for (let i = n; i > 0; i--) {
    if (dp[i][remaining] !== dp[i - 1][remaining]) {
      const crop = crops[i - 1];
      selectedCrops.push(crop);
      remaining -= crop.resourceCost;
    }
  }

  selectedCrops.reverse();
  const totalCost = selectedCrops.reduce((sum, item) => sum + item.resourceCost, 0);
  const totalYield = selectedCrops.reduce((sum, item) => sum + item.expectedYield, 0);

  return { selectedCrops, totalCost, totalYield };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please provide your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(input: InquiryFormInput, recipientEmail: string): string {
  const subject = `[Portfolio] ${input.topic} — ${input.name.trim()}`;
  const body = `Hi Phanith,\n\n${input.message.trim()}\n\nBest regards,\n${input.name.trim()}\n${input.email.trim()}`;
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface EmailCrosscheckResult {
  matches: boolean;
  enteredEmail: string;
  verifiedEmail: string;
}

/**
 * Compares a typed email address against the authenticated Google account email
 * so visitors cannot submit a message under a spoofed email address.
 */
export function crosscheckSenderEmail(
  enteredEmail: string,
  verifiedEmail: string
): EmailCrosscheckResult {
  const normalizedEntered = enteredEmail.trim().toLowerCase();
  const normalizedVerified = verifiedEmail.trim().toLowerCase();
  return {
    matches: normalizedEntered.length > 0 && normalizedEntered === normalizedVerified,
    enteredEmail: enteredEmail.trim(),
    verifiedEmail: verifiedEmail.trim(),
  };
}

export interface GmailMessagePayload {
  to: string;
  senderName: string;
  senderEmail: string;
  topic: string;
  message: string;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function encodeBase64UrlUtf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

/**
 * Builds an RFC 2822 UTF-8 MIME email encoded in base64url format for the
 * Gmail API `users.messages.send` endpoint.
 */
export function buildRawGmailMessage(payload: GmailMessagePayload): string {
  const safeTo = sanitizeHeaderValue(payload.to);
  const safeSenderEmail = sanitizeHeaderValue(payload.senderEmail);
  const safeSenderName = sanitizeHeaderValue(payload.senderName);
  const safeTopic = sanitizeHeaderValue(payload.topic);
  const subject = `[Portfolio] ${safeTopic} — ${safeSenderName}`;

  const bodyLines = [
    `Hi Phanith,`,
    '',
    payload.message.trim(),
    '',
    '---',
    `Sent via Portfolio Contact Form`,
    `Sender Name: ${safeSenderName}`,
    `Verified Email: ${safeSenderEmail}`,
    `Topic: ${safeTopic}`,
  ];

  const mimeMessage = [
    `To: ${safeTo}`,
    `Reply-To: ${safeSenderEmail}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    bodyLines.join('\r\n'),
  ].join('\r\n');

  return encodeBase64UrlUtf8(mimeMessage);
}
