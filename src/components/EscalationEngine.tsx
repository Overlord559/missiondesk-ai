import type { Ticket } from '../types';
import { ESCALATION_OPTIONS, escalationStyles } from '../utils/styles';

interface EscalationEngineProps {
  ticket: Ticket;
}

export function EscalationEngine({ ticket }: EscalationEngineProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--text-muted)]">
        AI recommendation based on urgency, category, and historical resolution patterns.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {ESCALATION_OPTIONS.map((option) => {
          const isActive = ticket.recommendedAction === option;
          return (
            <div key={option} className={escalationStyles(option, isActive)}>
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isActive && (
                  <span className="rounded bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Selected
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
