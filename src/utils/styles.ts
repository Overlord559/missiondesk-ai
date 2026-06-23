import type { EscalationAction, StepOutcome, SupportMetrics, Urgency } from '../types';

export function urgencyStyles(urgency: Urgency): string {
  switch (urgency) {
    case 'High':
      return 'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]';
    case 'Medium':
      return 'border-[var(--warning)]/30 bg-[var(--warning-soft)] text-[var(--warning)]';
    case 'Low':
      return 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]';
  }
}

export function statusStyles(status: string): string {
  switch (status) {
    case 'Open':
      return 'border-[var(--warning)]/30 bg-[var(--warning-soft)] text-[var(--warning)]';
    case 'In Progress':
      return 'border-[var(--primary)]/30 bg-[var(--primary-soft)] text-[var(--primary)]';
    case 'Pending Review':
      return 'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]';
    default:
      return 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]';
  }
}

export function confidenceColor(score: number): string {
  if (score >= 85) return 'text-[var(--success)]';
  if (score >= 70) return 'text-[var(--warning)]';
  return 'text-[var(--danger)]';
}

export function confidenceRingColor(score: number): string {
  if (score >= 85) return 'var(--success)';
  if (score >= 70) return 'var(--warning)';
  return 'var(--danger)';
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export const ESCALATION_OPTIONS: EscalationAction[] = [
  'Resolve now',
  'Request more info',
  'Escalate to Tier 2',
  'Security review',
];

export function escalationStyles(action: EscalationAction, isActive: boolean): string {
  const base = 'rounded-md border px-4 py-3 text-sm font-medium transition-all';
  if (!isActive) {
    return `${base} border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]`;
  }
  switch (action) {
    case 'Resolve now':
      return `${base} border-[var(--success)]/35 bg-[var(--success-soft)] text-[var(--success)] ring-1 ring-[var(--success)]/15`;
    case 'Request more info':
      return `${base} border-[var(--primary)]/35 bg-[var(--primary-soft)] text-[var(--primary)] ring-1 ring-[var(--primary)]/15`;
    case 'Escalate to Tier 2':
      return `${base} border-[var(--warning)]/35 bg-[var(--warning-soft)] text-[var(--warning)] ring-1 ring-[var(--warning)]/15`;
    case 'Security review':
      return `${base} border-[var(--danger)]/40 bg-[var(--danger-soft)] text-[var(--danger)] ring-1 ring-[var(--danger)]/20`;
  }
}

export function metricStyles(key: keyof SupportMetrics): { value: string; card: string } {
  switch (key) {
    case 'openTickets':
      return {
        value: 'text-[var(--warning)]',
        card: 'border-[var(--warning)]/25 bg-[var(--warning-soft)]',
      };
    case 'avgResolutionTime':
      return {
        value: 'text-[var(--success)]',
        card: 'border-[var(--success)]/25 bg-[var(--success-soft)]',
      };
    case 'repeatedIssuesThisWeek':
      return {
        value: 'text-[var(--warning)]',
        card: 'border-[var(--warning)]/25 bg-[var(--warning-soft)]',
      };
    case 'ticketsAutoTriaged':
      return {
        value: 'text-[var(--success)]',
        card: 'border-[var(--success)]/25 bg-[var(--success-soft)]',
      };
    case 'topIssueCategory':
      return {
        value: 'text-[var(--text)]',
        card: 'border-[var(--border)] bg-[var(--surface)]',
      };
    case 'escalationRate':
      return {
        value: 'text-[var(--danger)]',
        card: 'border-[var(--danger)]/25 bg-[var(--danger-soft)]',
      };
  }
}

export function auditStageStyles(isComplete: boolean, isCurrent: boolean): string {
  if (isCurrent) {
    return 'border-[var(--primary)] bg-[var(--primary-soft)]';
  }
  if (isComplete) {
    return 'border-[var(--success)] bg-[var(--success-soft)]';
  }
  return 'border-[var(--border)] bg-[var(--surface)]';
}

export function stepOutcomeStyles(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'border-[var(--success)]/30 bg-[var(--success-soft)]';
    case 'failed':
      return 'border-[var(--danger)]/30 bg-[var(--danger-soft)]';
    case 'new_info':
      return 'border-[var(--primary)]/30 bg-[var(--primary-soft)]';
    case 'skipped':
      return 'border-[var(--border)] bg-[var(--surface-alt)]';
    default:
      return 'border-[var(--border)] bg-[var(--surface)]';
  }
}

export function stepOutcomeBadge(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'text-[var(--success)]';
    case 'failed':
      return 'text-[var(--danger)]';
    case 'new_info':
      return 'text-[var(--primary)]';
    case 'skipped':
      return 'text-[var(--text-muted)]';
    default:
      return 'text-[var(--text-muted)]';
  }
}

export function actionLogOutcomeLabel(outcome: StepOutcome): string {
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
