import type { Ticket } from '../types';

interface ResolutionDraftProps {
  ticket: Ticket;
}

export function ResolutionDraft({ ticket }: ResolutionDraftProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>
        <h3 className="mb-2 text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
          User-facing instructions
        </h3>
        <ol className="space-y-2">
          {ticket.userInstructions.map((step, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text)]"
            >
              <span className="font-mono text-xs font-semibold text-[var(--primary)]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="mb-2 text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
          Technician notes
        </h3>
        <ul className="space-y-2">
          {ticket.technicianNotes.map((note, i) => (
            <li
              key={i}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-muted)]"
            >
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
