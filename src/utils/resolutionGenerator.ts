import type {
  ActionLogEntry,
  CopilotSample,
  GeneratedResolution,
  KBArticle,
  ParsedTicket,
  StepOutcome,
} from '../types';

function workedActions(log: ActionLogEntry[]): ActionLogEntry[] {
  return log.filter((e) => e.outcome === 'worked');
}

function failedActions(log: ActionLogEntry[]): ActionLogEntry[] {
  return log.filter((e) => e.outcome === 'failed');
}

/** Strip duplicate periods and tidy punctuation around command snippets. */
export function cleanPunctuation(text: string): string {
  return text
    .replace(/\.{2,}/g, '.')
    .replace(/\s+\./g, '.')
    .replace(/`\s*\.\s*`/g, '`')
    .replace(/(\))\.\./g, '$1.')
    .replace(/(`[^`]+`)\.\./g, '$1.')
    .replace(/\.\s*\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Sentence-case topic for natural closure phrasing without awkward all-lowercase. */
export function formatTopic(topic: string): string {
  const trimmed = topic.trim();
  if (!trimmed) return 'the reported issue';
  if (/^[A-Z]/.test(trimmed) && /[a-z]/.test(trimmed)) return trimmed;
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
}

const VERB_TO_GERUND: Record<string, string> = {
  add: 'adding',
  apply: 'applying',
  check: 'checking',
  clear: 'clearing',
  collect: 'collecting',
  compare: 'comparing',
  confirm: 'confirming',
  disable: 'disabling',
  escalate: 'escalating',
  force: 'forcing',
  free: 'freeing',
  gather: 'gathering',
  guide: 'guiding',
  identify: 'identifying',
  launch: 'launching',
  obtain: 'obtaining',
  ping: 'pinging',
  rebuild: 'rebuilding',
  remove: 'removing',
  reset: 'resetting',
  restart: 'restarting',
  review: 'reviewing',
  unlock: 'unlocking',
  validate: 'validating',
  verify: 'verifying',
};

/** Convert imperative troubleshooting action to past-tense gerund phrase. */
export function actionToGerund(action: string): string {
  const cleaned = cleanPunctuation(action.replace(/\.$/, ''));
  const match = cleaned.match(/^([A-Za-z]+)([\s\S]*)$/);
  if (!match) return cleaned;

  const [, verb, rest] = match;
  const gerund = VERB_TO_GERUND[verb.toLowerCase()] ?? `${verb.toLowerCase()}ing`;
  const remainder = rest.trimStart();
  const phrase = remainder ? `${gerund} ${remainder}` : gerund;
  return phrase.charAt(0).toLowerCase() + phrase.slice(1);
}

/** Normalize a full sentence: grammar helpers applied, single trailing period. */
export function normalizeSentence(text: string): string {
  let result = cleanPunctuation(text);
  result = result.replace(/\s+([,.])/g, '$1');
  if (!result.endsWith('.') && !result.endsWith('?') && !result.endsWith('!')) {
    result += '.';
  }
  return result.replace(/\.+$/, '.');
}

function formatWorkedSummary(entries: ActionLogEntry[]): string {
  if (entries.length === 0) return '';
  return entries
    .map((e) => {
      const gerund = actionToGerund(e.action);
      const note = e.notes ? ` (${cleanPunctuation(e.notes)})` : '';
      return `${gerund}${note}`;
    })
    .join('; then ');
}

export function generateResolutionNotes(
  parsed: ParsedTicket,
  actionLog: ActionLogEntry[],
  sample: CopilotSample | null,
  resolved: boolean,
  additionalContext: string[] = [],
): GeneratedResolution {
  const worked = workedActions(actionLog);
  const failed = failedActions(actionLog);
  const workedSummary = formatWorkedSummary(worked);

  let serviceNowNote: string;
  if (resolved && workedSummary) {
    serviceNowNote = normalizeSentence(
      `Resolved by ${workedSummary}. User confirmed the "${parsed.topic}" issue was addressed and normal operation restored`,
    );
  } else if (resolved && sample?.likelyResolution) {
    serviceNowNote = normalizeSentence(sample.likelyResolution);
  } else if (resolved) {
    serviceNowNote = normalizeSentence(
      `Issue "${parsed.topic}" resolved after guided troubleshooting. User confirmed normal operation`,
    );
  } else {
    serviceNowNote = normalizeSentence(
      `Troubleshooting in progress for "${parsed.topic}". ${worked.length} step(s) completed; ${failed.length} step(s) failed. Awaiting next action`,
    );
  }

  const internalLines = [
    `Requester: ${parsed.requester} (${parsed.department})`,
    `System: ${parsed.affectedSystem}`,
    `Category: ${parsed.likelyCategory}`,
    `Priority: ${parsed.priority} | Work hindered: ${parsed.workHindered ? 'Yes' : 'No'}`,
    '',
    'Action log:',
    ...actionLog.map(
      (e) =>
        `- Step ${e.stepNumber} [${outcomeLabel(e.outcome)}]: ${cleanPunctuation(e.action)}${e.notes ? ` — ${cleanPunctuation(e.notes)}` : ''}`,
    ),
  ];

  if (additionalContext.length) {
    internalLines.push('', 'Additional context from operator:', ...additionalContext.map((c) => `- ${c}`));
  }

  if (failed.length) {
    internalLines.push('', 'Failed steps:', ...failed.map((e) => `- ${cleanPunctuation(e.action)}`));
  }

  const customerClosureNote = resolved
    ? `Hi ${parsed.requester.split(' ')[0]},\n\nYour ticket regarding "${parsed.topic}" has been resolved. ${
        worked.length
          ? 'We completed the troubleshooting steps and confirmed your system is working normally.'
          : 'Please confirm everything is working as expected.'
      }\n\nIf the issue returns, reply to this ticket with any error messages or screenshots.\n\nThank you,\nIT Support`
    : `Hi ${parsed.requester.split(' ')[0]},\n\nWe are actively troubleshooting your ticket regarding "${parsed.topic}". We will update you shortly with next steps.\n\nThank you,\nIT Support`;

  let escalationSummary: string | undefined;
  if (!resolved && (failed.length >= 2 || parsed.priority.startsWith('P1'))) {
    escalationSummary = normalizeSentence(
      `Escalation recommended for "${parsed.topic}". Requester: ${parsed.requester} (${parsed.department}). System: ${parsed.affectedSystem}. ${failed.length} troubleshooting step(s) failed. Business impact: ${parsed.businessImpact}. Next: route to Tier 2 or specialist queue with action log attached`,
    );
  } else if (!resolved && failed.length > 0) {
    escalationSummary = normalizeSentence(
      `Partial progress on "${parsed.topic}". Failed steps require Tier 2 review: ${failed.map((e) => cleanPunctuation(e.action)).join('; ')}`,
    );
  }

  return {
    serviceNowNote,
    internalWorkNotes: internalLines.join('\n'),
    customerClosureNote,
    escalationSummary,
  };
}

export function generateKBArticle(
  parsed: ParsedTicket,
  actionLog: ActionLogEntry[],
  sample: CopilotSample | null,
): KBArticle {
  const base = sample?.kbTemplate ?? {
    title: parsed.topic,
    appliesTo: parsed.affectedSystem,
    symptoms: [parsed.symptoms],
    resolutionSteps: [],
    escalationTrigger: 'Escalate if standard remediation fails.',
    prevention: 'Document root cause after closure.',
  };

  const worked = workedActions(actionLog);
  const resolutionSteps =
    worked.length > 0
      ? worked.map((e) => cleanPunctuation(e.action.replace(/\.$/, '')))
      : base.resolutionSteps;

  return {
    title: base.title,
    appliesTo: base.appliesTo,
    symptoms: base.symptoms,
    resolutionSteps,
    escalationTrigger: base.escalationTrigger,
    prevention: base.prevention,
  };
}

function outcomeLabel(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'Worked';
    case 'failed':
      return 'Did Not Work';
    case 'new_info':
      return 'New Info';
    case 'skipped':
      return 'Skipped';
    default:
      return 'Pending';
  }
}

export function formatKBArticleText(kb: KBArticle): string {
  return [
    `Title:\n${kb.title}`,
    '',
    `Applies To:\n${kb.appliesTo}`,
    '',
    'Symptoms:',
    ...kb.symptoms.map((s) => `- ${s}`),
    '',
    'Resolution Steps:',
    ...kb.resolutionSteps.map((s, i) => `${i + 1}. ${s}`),
    '',
    `Escalation Trigger:\n${kb.escalationTrigger}`,
    '',
    `Prevention:\n${kb.prevention}`,
  ].join('\n');
}
