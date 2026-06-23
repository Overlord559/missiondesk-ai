import type { EscalationAction, Urgency } from '../types';

export function urgencyStyles(urgency: Urgency): string {
  switch (urgency) {
    case 'High':
      return 'bg-red-500/15 text-red-300 border-red-500/30';
    case 'Medium':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    case 'Low':
      return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
  }
}

export function confidenceColor(score: number): string {
  if (score >= 85) return 'text-emerald-400';
  if (score >= 70) return 'text-amber-400';
  return 'text-orange-400';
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
  const base = 'rounded-lg border px-4 py-3 text-sm font-medium transition-all';
  if (!isActive) {
    return `${base} border-slate-800 bg-slate-900/50 text-slate-500`;
  }
  switch (action) {
    case 'Resolve now':
      return `${base} border-emerald-500/50 bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/30`;
    case 'Request more info':
      return `${base} border-blue-500/50 bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/30`;
    case 'Escalate to Tier 2':
      return `${base} border-amber-500/50 bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/30`;
    case 'Security review':
      return `${base} border-red-500/50 bg-red-500/10 text-red-300 ring-1 ring-red-500/30`;
  }
}
