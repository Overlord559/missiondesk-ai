import type { Ticket } from '../types';
import { ESCALATION_OPTIONS, escalationStyles } from '../utils/styles';

interface EscalationEngineProps {
  ticket: Ticket;
}

export function EscalationEngine({ ticket }: EscalationEngineProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--haze)]">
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
                  <span className="rounded bg-[var(--signal-soft)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--signal)]">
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
