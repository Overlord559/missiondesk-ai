import type { Ticket } from '../types';

interface ResolutionDraftProps {
  ticket: Ticket;
}

export function ResolutionDraft({ ticket }: ResolutionDraftProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>
        <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--haze-dim)]">
          User-facing instructions
        </h3>
        <ol className="space-y-2">
          {ticket.userInstructions.map((step, i) => (
            <li
              key={i}
              className="flex gap-3 rounded border border-[var(--line)] bg-[var(--obsidian)]/40 px-3 py-2.5 text-sm text-[var(--haze)]"
            >
              <span className="font-mono text-xs text-[var(--signal)]">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--haze-dim)]">
          Technician notes
        </h3>
        <ul className="space-y-2">
          {ticket.technicianNotes.map((note, i) => (
            <li
              key={i}
              className="rounded border border-[var(--line)] bg-[var(--obsidian)]/40 px-3 py-2.5 text-sm text-[var(--haze-dim)]"
            >
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
