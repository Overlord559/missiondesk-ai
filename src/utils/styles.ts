import type { EscalationAction, Urgency } from '../types';

export function urgencyStyles(urgency: Urgency): string {
  switch (urgency) {
    case 'High':
      return 'border-[var(--signal)]/35 bg-[var(--signal-soft)] text-[var(--signal)]';
    case 'Medium':
      return 'border-[var(--line-strong)] bg-[var(--steel)]/50 text-[var(--haze)]';
    case 'Low':
      return 'border-[var(--line)] bg-[var(--steel)]/30 text-[var(--haze-dim)]';
  }
}

export function confidenceColor(score: number): string {
  if (score >= 85) return 'text-[var(--paper)]';
  if (score >= 70) return 'text-[var(--signal)]';
  return 'text-[var(--haze)]';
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
  const base = 'rounded border px-4 py-3 text-sm font-medium transition-all';
  if (!isActive) {
    return `${base} border-[var(--line)] bg-[var(--steel)]/30 text-[var(--haze-dim)]`;
  }
  switch (action) {
    case 'Resolve now':
      return `${base} border-[var(--paper)]/25 bg-[var(--steel)]/60 text-[var(--paper)] ring-1 ring-[var(--line-strong)]`;
    case 'Request more info':
      return `${base} border-[var(--haze)]/30 bg-[var(--steel)]/50 text-[var(--haze)] ring-1 ring-[var(--line)]`;
    case 'Escalate to Tier 2':
      return `${base} border-[var(--signal)]/40 bg-[var(--signal-soft)] text-[var(--signal)] ring-1 ring-[var(--signal)]/20`;
    case 'Security review':
      return `${base} border-[var(--signal)]/50 bg-[var(--signal-soft)] text-[var(--signal)] ring-1 ring-[var(--signal-glow)]`;
  }
}
