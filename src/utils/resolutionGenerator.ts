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

function formatWorkedSummary(entries: ActionLogEntry[]): string {
  if (entries.length === 0) return '';
  return entries
    .map((e) => {
      const note = e.notes ? ` (${e.notes})` : '';
      return `${e.action}${note}`;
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
    serviceNowNote = `Resolved by ${workedSummary}. User confirmed ${parsed.topic.toLowerCase()} issue addressed and normal operation restored.`;
  } else if (resolved && sample?.likelyResolution) {
    serviceNowNote = sample.likelyResolution;
  } else if (resolved) {
    serviceNowNote = `Issue "${parsed.topic}" resolved after guided troubleshooting. User confirmed normal operation.`;
  } else {
    serviceNowNote = `Troubleshooting in progress for "${parsed.topic}". ${worked.length} step(s) completed; ${failed.length} step(s) failed. Awaiting next action.`;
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
        `- Step ${e.stepNumber} [${outcomeLabel(e.outcome)}]: ${e.action}${e.notes ? ` — ${e.notes}` : ''}`,
    ),
  ];

  if (additionalContext.length) {
    internalLines.push('', 'Additional context from operator:', ...additionalContext.map((c) => `- ${c}`));
  }

  if (failed.length) {
    internalLines.push('', 'Failed steps:', ...failed.map((e) => `- ${e.action}`));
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
    escalationSummary = `Escalation recommended for "${parsed.topic}". Requester: ${parsed.requester} (${parsed.department}). System: ${parsed.affectedSystem}. ${failed.length} troubleshooting step(s) failed. Business impact: ${parsed.businessImpact}. Next: route to Tier 2 or specialist queue with action log attached.`;
  } else if (!resolved && failed.length > 0) {
    escalationSummary = `Partial progress on "${parsed.topic}". Failed steps require Tier 2 review: ${failed.map((e) => e.action).join('; ')}.`;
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
      ? worked.map((e) => e.action.replace(/\.$/, ''))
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
