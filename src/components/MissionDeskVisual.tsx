/** CSS-built mini copilot preview — enterprise product screenshot frame. */
export function MissionDeskVisual() {
  return (
    <div
      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-[var(--shadow-md)] sm:p-4"
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Live workflow preview
        </span>
        <span className="rounded-full border border-[var(--success)]/30 bg-[var(--success-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--success)]">
          Resolve path
        </span>
      </div>

      <div className="space-y-2 text-[10px] leading-snug sm:text-[11px]">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
          <p className="font-mono text-[9px] font-semibold uppercase text-[var(--text-muted)]">
            Step 1 · Raw ticket
          </p>
          <p className="mt-1 font-medium text-[var(--text)]">
            Jordan Miles · Shared mailbox not updating…
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--primary)]/25 bg-[var(--primary-soft)] p-2.5">
            <p className="font-mono text-[9px] font-semibold uppercase text-[var(--primary)]">
              Step 2 · Parsed
            </p>
            <p className="mt-1 text-[var(--text)]">Accounting · P2 · M365</p>
          </div>
          <div className="rounded-lg border border-[var(--success)]/30 bg-[var(--success-soft)] p-2.5">
            <p className="font-mono text-[9px] font-semibold uppercase text-[var(--success)]">
              Step 3 · Worked
            </p>
            <p className="mt-1 text-[var(--text)]">OWA sync confirmed ✓</p>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[#fafbfc] p-2.5">
          <p className="font-mono text-[9px] font-semibold uppercase text-[var(--text-muted)]">
            Step 4–5 · Notes + KB
          </p>
          <p className="mt-1 text-[var(--text-muted)]">
            ServiceNow resolution note ready to copy…
          </p>
        </div>
      </div>
    </div>
  );
}
