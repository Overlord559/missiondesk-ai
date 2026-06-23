import type { ActionLogEntry, StepOutcome } from '../types';
import { actionLogOutcomeLabel } from '../utils/styles';

interface ActionLogProps {
  entries: ActionLogEntry[];
}

function dotClass(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'action-timeline__dot action-timeline__dot--worked';
    case 'failed':
      return 'action-timeline__dot action-timeline__dot--failed';
    case 'new_info':
      return 'action-timeline__dot action-timeline__dot--new_info';
    case 'skipped':
      return 'action-timeline__dot action-timeline__dot--skipped';
    default:
      return 'action-timeline__dot';
  }
}

function badgeClass(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]';
    case 'failed':
      return 'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]';
    case 'new_info':
      return 'border-[var(--primary)]/30 bg-[var(--primary-soft)] text-[var(--primary)]';
    default:
      return 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]';
  }
}

export function ActionLog({ entries }: ActionLogProps) {
  if (entries.length === 0) {
    return (
      <div className="empty-state py-8">
        <span className="empty-state__icon" aria-hidden="true">
          📋
        </span>
        <p className="text-sm font-medium text-[var(--text)]">Action log empty</p>
        <p className="max-w-[220px] text-xs leading-relaxed text-[var(--text-muted)]">
          Mark troubleshooting steps as Worked, Did Not Work, or New Info to build the log
          automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="action-timeline">
      {entries.map((entry) => (
        <div key={entry.id} className="action-timeline__item">
          <span className={dotClass(entry.outcome)} aria-hidden="true" />
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-sm)]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-xs font-semibold text-[var(--text)]">
                Step {entry.stepNumber}
              </p>
              <span
                className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${badgeClass(entry.outcome)}`}
              >
                {actionLogOutcomeLabel(entry.outcome)}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-snug text-[var(--text)]">{entry.action}</p>
            {entry.notes && (
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">{entry.notes}</p>
            )}
            <time className="mt-2 block font-mono text-[10px] text-[var(--text-muted)]">
              {new Date(entry.timestamp).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              })}
            </time>
          </div>
        </div>
      ))}
    </div>
  );
}
