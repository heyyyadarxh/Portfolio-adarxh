export type RiskLevel = 'safe' | 'suspicious' | 'high-risk';

export interface PhishSignal {
  label: string;
  detail: string;
  impact: 'positive' | 'warning' | 'critical';
  points: number;
}

export interface PhishAnalysisResult {
  normalizedUrl: string;
  hostname: string;
  score: number;
  level: RiskLevel;
  verdict: string;
  signals: PhishSignal[];
}

const SUSPICIOUS_TLDS = new Set([
  'xyz',
  'top',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'click',
  'work',
  'zip',
  'mov',
  'loan',
  'support',
]);

const SENSITIVE_KEYWORDS = [
  'login',
  'verify',
  'secure',
  'account',
  'update',
  'signin',
  'banking',
  'wallet',
  'password',
  'confirm',
  'suspend',
  'urgent',
];

const SPOOF_BRANDS = [
  { brand: 'paypal', official: 'paypal.com', lookalike: /paypa[l1]|p4ypal|pay-pal/i },
  { brand: 'google', official: 'google.com', lookalike: /g00gle|goog1e|g0ogle/i },
  { brand: 'microsoft', official: 'microsoft.com', lookalike: /micr0soft|mircosoft|micro-soft/i },
  { brand: 'amazon', official: 'amazon.com', lookalike: /amaz0n|arnazon|amz-secure/i },
  { brand: 'apple', official: 'apple.com', lookalike: /app1e|appl3|icloud-verify/i },
];

export const PHISHGUARD_PRESETS = [
  {
    label: 'High-Risk Spoof',
    url: 'http://paypa1-secure-login.verify-account.xyz/auth/confirm?session=8931',
  },
  {
    label: 'IP Credential Lure',
    url: 'http://192.168.44.12/banking/update-password',
  },
  {
    label: 'Trusted Repository',
    url: 'https://github.com/heyyyadarxh/Plant-Disease-Prediction',
  },
] as const;

export function analyzeUrl(rawInput: string): PhishAnalysisResult | { error: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { error: 'Enter a URL to inspect.' };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { error: 'Please enter a valid web address (for example, https://example.com).' };
  }

  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return { error: 'Enter a complete domain name or IP address.' };
  }

  const signals: PhishSignal[] = [];
  let score = 0;

  const hostname = parsed.hostname.toLowerCase();
  const fullLower = parsed.href.toLowerCase();
  const parts = hostname.split('.').filter(Boolean);
  const tld = parts[parts.length - 1] ?? '';

  // 1. Transport security
  if (parsed.protocol === 'http:') {
    score += 18;
    signals.push({
      label: 'Unencrypted HTTP',
      detail: 'Connection lacks TLS encryption, which is common on throwaway phishing hosts.',
      impact: 'warning',
      points: 18,
    });
  } else {
    signals.push({
      label: 'HTTPS Transport',
      detail: 'Encrypted transport detected (note: HTTPS alone does not prove legitimacy).',
      impact: 'positive',
      points: 0,
    });
  }

  // 2. Direct IPv4 host
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
    score += 36;
    signals.push({
      label: 'Raw IP Hostname',
      detail: 'Uses a literal IPv4 address instead of a registered domain name.',
      impact: 'critical',
      points: 36,
    });
  }

  // 3. Embedded @ credential/redirect trick
  if (trimmed.includes('@')) {
    score += 30;
    signals.push({
      label: 'Embedded "@" Redirect',
      detail: 'URLs containing "@" can mask the real destination host.',
      impact: 'critical',
      points: 30,
    });
  }

  // 4. Suspicious TLD
  if (SUSPICIOUS_TLDS.has(tld)) {
    score += 22;
    signals.push({
      label: `High-Abuse TLD (.${tld})`,
      detail: `The .${tld} top-level domain has elevated abuse rates in phishing campaigns.`,
      impact: 'warning',
      points: 22,
    });
  }

  // 5. Lookalike / brand spoofing
  for (const entry of SPOOF_BRANDS) {
    const isOfficial = hostname === entry.official || hostname.endsWith(`.${entry.official}`);
    if (!isOfficial && (entry.lookalike.test(hostname) || hostname.includes(entry.brand))) {
      score += 32;
      signals.push({
        label: `Brand Impersonation (${entry.brand})`,
        detail: `Hostname references or imitates "${entry.brand}" outside ${entry.official}.`,
        impact: 'critical',
        points: 32,
      });
      break;
    }
  }

  // 6. Subdomain nesting
  if (parts.length >= 4 && !/^\d/.test(hostname)) {
    score += 16;
    signals.push({
      label: 'Excessive Subdomains',
      detail: `${parts.length} domain labels detected; attackers often chain subdomains to mimic trusted paths.`,
      impact: 'warning',
      points: 16,
    });
  }

  // 7. Hyphen density in hostname
  const hyphenCount = (hostname.match(/-/g) ?? []).length;
  if (hyphenCount >= 2) {
    score += 12;
    signals.push({
      label: 'Hyphenated Host Pattern',
      detail: `${hyphenCount} hyphens in hostname suggest dynamically generated lure infrastructure.`,
      impact: 'warning',
      points: 12,
    });
  }

  // 8. Credential lure keywords
  const matchedKeywords = SENSITIVE_KEYWORDS.filter((kw) => fullLower.includes(kw));
  if (matchedKeywords.length >= 2) {
    const pts = Math.min(24, matchedKeywords.length * 8);
    score += pts;
    signals.push({
      label: 'Credential Lure Terms',
      detail: `Multiple high-urgency keywords found: ${matchedKeywords.slice(0, 4).join(', ')}.`,
      impact: 'warning',
      points: pts,
    });
  }

  // 9. Excessive URL length
  if (parsed.href.length > 75) {
    score += 10;
    signals.push({
      label: 'Abnormally Long URL',
      detail: `URL length is ${parsed.href.length} characters, often used to obscure destination parameters.`,
      impact: 'warning',
      points: 10,
    });
  }

  if (score === 0) {
    signals.push({
      label: 'Clean Lexical Structure',
      detail: 'No spoofing patterns, risky TLDs, raw IP hosts, or credential lure keywords detected.',
      impact: 'positive',
      points: 0,
    });
  }

  const clampedScore = Math.min(100, score);
  let level: RiskLevel = 'safe';
  let verdict = 'Low Risk — Structure looks standard';

  if (clampedScore >= 55) {
    level = 'high-risk';
    verdict = 'High Phishing Risk — Do not enter credentials';
  } else if (clampedScore >= 25) {
    level = 'suspicious';
    verdict = 'Elevated Risk — Verify sender and domain carefully';
  }

  return {
    normalizedUrl: parsed.href,
    hostname,
    score: clampedScore,
    level,
    verdict,
    signals,
  };
}
