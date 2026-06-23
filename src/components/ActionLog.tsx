import type { ActionLogEntry } from '../types';
import { actionLogOutcomeLabel, stepOutcomeBadge } from '../utils/styles';

interface ActionLogProps {
  entries: ActionLogEntry[];
}

export function ActionLog({ entries }: ActionLogProps) {
  if (entries.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-4 py-6 text-center text-sm text-[var(--text-muted)]">
        No actions logged yet. Mark troubleshooting steps to build the action log automatically.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[var(--text)]">
              Step {entry.stepNumber}: {entry.action}
            </span>
            <span
              className={`text-[10px] font-semibold uppercase tracking-wide ${stepOutcomeBadge(entry.outcome)}`}
            >
              {actionLogOutcomeLabel(entry.outcome)}
            </span>
          </div>
          {entry.notes && (
            <p className="mt-1 text-xs text-[var(--text-muted)]">{entry.notes}</p>
          )}
          <time className="mt-1 block font-mono text-[10px] text-[var(--text-muted)]">
            {new Date(entry.timestamp).toLocaleTimeString()}
          </time>
        </li>
      ))}
    </ul>
  );
}
