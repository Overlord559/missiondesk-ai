import { copilotSamples } from '../data/copilotSamples';
import type { KBArticle, ParsedTicket, ParseResult, TroubleshootingStep } from '../types';

const FIELD_PATTERNS: { key: keyof ParsedTicket; labels: string[] }[] = [
  { key: 'requester', labels: ['Customer', 'Requester', 'User', 'Name'] },
  { key: 'department', labels: ['Department', 'Dept', 'Team'] },
  { key: 'topic', labels: ['Topic', 'Subject', 'Issue', 'Title', 'Summary'] },
  { key: 'affectedSystem', labels: ['System', 'Affected System', 'Application', 'Platform'] },
  { key: 'priority', labels: ['Priority', 'Urgency', 'Severity'] },
  { key: 'businessImpact', labels: ['Business Impact', 'Impact'] },
  { key: 'symptoms', labels: ['Symptoms', 'Problem', 'Description'] },
  { key: 'userAlreadyTried', labels: ['Already Tried', 'User Tried', 'Tried'] },
  { key: 'likelyCategory', labels: ['Category', 'Likely Category'] },
  { key: 'missingInformation', labels: ['Missing Information', 'Missing Info', 'Needs Info'] },
  { key: 'urgencyRationale', labels: ['Urgency Rationale', 'Urgency Reason'] },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function extractField(text: string, labels: string[]): string {
  for (const label of labels) {
    const regex = new RegExp(`^${label}\\s*[:：]\\s*(.+)$`, 'im');
    const match = text.match(regex);
    if (match) return match[1].trim();
  }
  return '';
}

function extractWorkHindered(text: string): boolean {
  const value = extractField(text, ['Work Hindered', 'Work Blocked', 'Blocking Work']);
  if (!value) {
    return /work hindered:\s*yes/i.test(text) || /blocking work:\s*yes/i.test(text);
  }
  return /^yes/i.test(value);
}

function extractDetails(text: string): string {
  const match = text.match(/^Details?\s*[:：]\s*([\s\S]+)$/im);
  return match ? match[1].trim() : '';
}

function inferCategory(topic: string, details: string): string {
  const combined = `${topic} ${details}`.toLowerCase();
  if (/outlook|email|teams|m365|office/i.test(combined)) return 'Email & Collaboration';
  if (/vpn|globalprotect|network/i.test(combined)) return 'Network Access';
  if (/lock|password|ad\b|account/i.test(combined)) return 'Identity & Access';
  if (/mfa|authenticator|entra/i.test(combined)) return 'Security & Identity';
  if (/printer|print/i.test(combined)) return 'Hardware & Peripherals';
  if (/drive|share|folder|access denied|permission/i.test(combined)) return 'File Access & Permissions';
  if (/slow|performance|freeze|disk/i.test(combined)) return 'Endpoint Performance';
  return 'General IT Support';
}

function inferSystem(topic: string, details: string, category: string): string {
  const combined = `${topic} ${details}`.toLowerCase();
  if (/outlook/i.test(combined)) return 'Microsoft 365 / Outlook on Windows 11';
  if (/vpn|globalprotect/i.test(combined)) return 'GlobalProtect VPN';
  if (/lock|ad\b/i.test(combined)) return 'Active Directory';
  if (/mfa|authenticator/i.test(combined)) return 'Microsoft Entra ID';
  if (/printer/i.test(combined)) return 'Network printer';
  if (/drive|share|folder/i.test(combined)) return 'File server / permissions';
  if (/laptop|windows 11/i.test(combined)) return 'Windows 11 laptop';
  return category;
}

function inferPriority(text: string): string {
  const explicit = extractField(text, ['Priority', 'Urgency', 'Severity']);
  if (explicit) return explicit;
  if (/p1|critical|urgent|high/i.test(text)) return 'P1';
  if (/p2|medium/i.test(text)) return 'P2';
  if (/p3|low/i.test(text)) return 'P3';
  return 'P3';
}

function inferUrgencyRationale(priority: string, workHindered: boolean, impact: string): string {
  if (priority.startsWith('P1') || workHindered) {
    return impact
      ? `${priority} — work hindered. ${impact}`
      : `${priority} — work hindered; expedite troubleshooting.`;
  }
  return impact ? `${priority} — ${impact}` : `${priority} — standard queue priority.`;
}

function inferMissingInfo(parsed: Partial<ParsedTicket>): string {
  const missing: string[] = [];
  if (!parsed.symptoms) missing.push('Detailed symptom description');
  if (!parsed.userAlreadyTried) missing.push('Steps user already attempted');
  if (!parsed.affectedSystem || parsed.affectedSystem === 'General IT Support') {
    missing.push('Affected system/application version');
  }
  if (!parsed.businessImpact) missing.push('Business impact statement');
  return missing.length ? missing.join('; ') + '.' : 'None identified — sufficient context to proceed.';
}

function matchSample(rawText: string): (typeof copilotSamples)[number] | undefined {
  const normalized = normalize(rawText);

  for (const sample of copilotSamples) {
    if (normalize(sample.rawTicketText) === normalized) return sample;
  }

  for (const sample of copilotSamples) {
    const topic = normalize(sample.parsed.topic);
    const requester = normalize(sample.parsed.requester);
    if (normalized.includes(topic) && normalized.includes(requester)) return sample;
  }

  for (const sample of copilotSamples) {
    if (normalized.includes(normalize(sample.parsed.topic))) return sample;
  }

  return undefined;
}

function parseFromLabels(rawText: string): ParsedTicket {
  const partial: Partial<ParsedTicket> = {};

  for (const { key, labels } of FIELD_PATTERNS) {
    if (key === 'workHindered') continue;
    const value = extractField(rawText, labels);
    if (value) partial[key] = value;
  }

  const details = extractDetails(rawText);
  if (!partial.symptoms && details) partial.symptoms = details.split('.')[0] + '.';
  if (!partial.userAlreadyTried && details) {
    const triedMatch = details.match(/(?:restarted|retried|tried)[^.]+\./i);
    if (triedMatch) partial.userAlreadyTried = triedMatch[0];
  }

  const topic = partial.topic ?? 'Untitled ticket';
  const category = partial.likelyCategory ?? inferCategory(topic, details);
  const priority = partial.priority ?? inferPriority(rawText);
  const workHindered = extractWorkHindered(rawText);
  const businessImpact = partial.businessImpact ?? 'Not specified';

  const parsed: ParsedTicket = {
    requester: partial.requester ?? 'Unknown requester',
    department: partial.department ?? 'Unknown department',
    topic,
    affectedSystem:
      partial.affectedSystem ?? inferSystem(topic, details, category),
    priority,
    businessImpact,
    workHindered,
    symptoms: partial.symptoms ?? (details || 'No symptom details provided.'),
    userAlreadyTried: partial.userAlreadyTried ?? 'Not documented.',
    likelyCategory: category,
    missingInformation: partial.missingInformation ?? '',
    urgencyRationale: partial.urgencyRationale ?? '',
  };

  parsed.missingInformation =
    parsed.missingInformation || inferMissingInfo(parsed);
  parsed.urgencyRationale =
    parsed.urgencyRationale ||
    inferUrgencyRationale(parsed.priority, parsed.workHindered, parsed.businessImpact);

  return parsed;
}

function genericSteps(category: string): TroubleshootingStep[] {
  return [
    {
      id: 'gen-1',
      stepNumber: 1,
      action: 'Gather missing ticket details from the requester.',
      whyItMatters: 'Incomplete intake leads to wrong remediation path.',
      expectedResult: 'Symptoms, error messages, and user attempts documented.',
    },
    {
      id: 'gen-2',
      stepNumber: 2,
      action: `Apply standard ${category} triage checklist from the knowledge base.`,
      whyItMatters: 'Category-specific steps reduce time-to-resolution.',
      expectedResult: 'Initial diagnostic outcome recorded in action log.',
    },
    {
      id: 'gen-3',
      stepNumber: 3,
      action: 'Validate fix with the requester and document work notes.',
      whyItMatters: 'Confirms resolution before closure and supports audit trail.',
      expectedResult: 'User confirms issue resolved or escalation criteria met.',
    },
  ];
}

function genericKB(parsed: ParsedTicket): KBArticle {
  return {
    title: parsed.topic,
    appliesTo: parsed.affectedSystem,
    symptoms: [parsed.symptoms],
    resolutionSteps: [
      'Gather complete symptom and environment details.',
      'Apply category-specific troubleshooting steps.',
      'Validate resolution with requester.',
    ],
    escalationTrigger: 'Escalate if standard remediation fails or business impact increases.',
    prevention: 'Document root cause and update team runbook after closure.',
  };
}

export function parseRawTicket(rawText: string): ParseResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Paste ticket text before analyzing.');
  }

  const matched = matchSample(trimmed);
  if (matched) {
    return {
      parsed: { ...matched.parsed },
      sampleId: matched.id,
      steps: matched.troubleshootingSteps.map((s) => ({ ...s })),
      kbTemplate: { ...matched.kbTemplate },
      likelyResolution: matched.likelyResolution,
    };
  }

  const parsed = parseFromLabels(trimmed);
  return {
    parsed,
    sampleId: null,
    steps: genericSteps(parsed.likelyCategory),
    kbTemplate: genericKB(parsed),
    likelyResolution: null,
  };
}
