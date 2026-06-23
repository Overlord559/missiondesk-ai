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
  if (/outlook|email|teams|m365|office|shared mailbox|mailbox/i.test(combined)) return 'Email & Collaboration';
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
  if (/shared mailbox/i.test(combined)) return 'Microsoft 365 / Outlook shared mailbox';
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

type CategoryStepHints = { quickFixes: string; validateConfig: string };

function categoryStepHints(category: string): CategoryStepHints {
  switch (category) {
    case 'Email & Collaboration':
      return {
        quickFixes:
          'Compare Outlook desktop vs Outlook Web, check shared mailbox permissions, and review cached mode / sync status.',
        validateConfig:
          'Validate mailbox automapping, remove and re-add the shared mailbox, and recreate the Outlook profile if desktop sync remains stale.',
      };
    case 'Network Access':
      return {
        quickFixes:
          'Verify internet connectivity, VPN client status, credentials, MFA prompts, and certificate/session state.',
        validateConfig:
          'Clear VPN cache, reset portal-side session, confirm VPN group membership, and retest from a known-good network.',
      };
    case 'Identity & Access':
      return {
        quickFixes:
          'Verify lockout source, password sync status, cached credentials on affected devices, and mobile mail clients.',
        validateConfig:
          'Unlock the account, clear stale credentials, force password sync if hybrid, and confirm successful login with MFA.',
      };
    case 'Hardware & Peripherals':
      return {
        quickFixes:
          'Verify printer online status, print queue, spooler service, IP/connectivity, and driver availability.',
        validateConfig:
          'Clear stuck jobs, restart spooler, check for IP/DHCP conflicts, and validate driver/firmware after recent updates.',
      };
    case 'Security & Identity':
      return {
        quickFixes:
          'Verify user identity, review sign-in logs, confirm registered MFA methods, and check for stale device registrations.',
        validateConfig:
          'Reset MFA methods after approval, remove stale authenticator devices, and guide user through re-registration with backup codes.',
      };
    case 'File Access & Permissions':
      return {
        quickFixes:
          'Verify exact share path, AD group membership, access scope, and any recent permission or role changes.',
        validateConfig:
          'Obtain manager approval if required, add user to the correct security group, allow AD replication, and retest access.',
      };
    case 'Endpoint Performance':
      return {
        quickFixes:
          'Review startup apps, available disk space, pending updates, and Task Manager resource usage during the reported symptom.',
        validateConfig:
          'Clear temp files and app caches, disable non-essential startup items, apply pending updates, and schedule hardware review if slowness persists.',
      };
    default:
      return {
        quickFixes: `Apply known quick fixes for ${category} based on the affected system and reported symptoms.`,
        validateConfig:
          'Validate permissions, session state, cache, and configuration settings relevant to the reported category.',
      };
  }
}

function genericSteps(category: string): TroubleshootingStep[] {
  const hints = categoryStepHints(category);

  return [
    {
      id: 'gen-1',
      stepNumber: 1,
      action: 'Confirm requester impact and reproduce the issue with the user on a live session or screen share.',
      whyItMatters: 'Validates urgency, scope, and whether the issue is user-specific or widespread.',
      expectedResult: 'Impact confirmed; issue reproduced or key error captured.',
    },
    {
      id: 'gen-2',
      stepNumber: 2,
      action:
        'Collect environment details: device model, OS version, application/client, network/VPN state, and exact error messages.',
      whyItMatters: 'Environment context prevents wrong remediation and speeds root-cause identification.',
      expectedResult: 'Device, OS, app, network, and error details documented in the ticket.',
    },
    {
      id: 'gen-3',
      stepNumber: 3,
      action: hints.quickFixes,
      whyItMatters: 'Category-specific quick fixes resolve many tickets before escalation.',
      expectedResult: 'Quick-fix outcome recorded; symptom improves or next path identified.',
    },
    {
      id: 'gen-4',
      stepNumber: 4,
      action: hints.validateConfig,
      whyItMatters: 'Configuration and permission issues often persist after surface-level fixes.',
      expectedResult: 'Permissions, session, cache, or profile state validated and corrected.',
    },
    {
      id: 'gen-5',
      stepNumber: 5,
      action:
        'Confirm resolution with the requester or prepare an escalation summary with action log, failed steps, and business impact.',
      whyItMatters: 'Ensures closure quality and gives Tier 2 a complete handoff when needed.',
      expectedResult: 'User confirms resolution or escalation package ready for specialist queue.',
    },
  ];
}

function genericKB(parsed: ParsedTicket): KBArticle {
  const hints = categoryStepHints(parsed.likelyCategory);

  return {
    title: parsed.topic,
    appliesTo: parsed.affectedSystem,
    symptoms: [parsed.symptoms],
    resolutionSteps: [
      'Confirm requester impact and reproduce the issue.',
      'Collect device, OS, application, network, and error details.',
      hints.quickFixes.replace(/\.$/, ''),
      hints.validateConfig.replace(/\.$/, ''),
      'Confirm resolution with requester or prepare escalation summary.',
    ],
    escalationTrigger: 'Escalate if standard remediation fails, multiple users are affected, or business impact increases.',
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
