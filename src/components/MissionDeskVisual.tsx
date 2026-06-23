/** CSS-built mini copilot preview — enterprise product screenshot frame. */
export function MissionDeskVisual() {
  return (
    <div
      className="visual-frame overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-md)] sm:p-4"
      aria-hidden="true"
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-[var(--border)] pb-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
          Resolution copilot · preview
        </span>
        <span className="rounded-full border border-[var(--primary)]/25 bg-[var(--primary-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--primary)]">
          Paste → Resolve
        </span>
      </div>

      <div className="space-y-2 text-[10px] leading-snug sm:text-[11px]">
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-2">
          <p className="font-mono text-[9px] text-[var(--text-muted)]">RAW TICKET</p>
          <p className="mt-1 text-[var(--text)]">Customer: Sarah Kim · Outlook won&apos;t open…</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-2">
            <p className="font-mono text-[9px] text-[var(--primary)]">PARSED</p>
            <p className="mt-1 text-[var(--text)]">Finance · P2 · M365</p>
          </div>
          <div className="rounded-md border border-[var(--success)]/25 bg-[var(--success-soft)] p-2">
            <p className="font-mono text-[9px] text-[var(--success)]">STEP 2</p>
            <p className="mt-1 text-[var(--text)]">Clear credentials ✓</p>
          </div>
        </div>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2">
          <p className="font-mono text-[9px] text-[var(--text-muted)]">RESOLUTION NOTE</p>
          <p className="mt-1 text-[var(--text-muted)]">
            Rebuilt Outlook profile; user confirmed sync…
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-1 border-t border-[var(--border)] pt-2">
        {['Paste', 'Parse', 'Troubleshoot', 'Resolve', 'KB'].map((step, i) => (
          <div key={step} className="flex flex-1 flex-col items-center gap-1">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                i < 3 ? 'bg-[var(--success)]' : i === 3 ? 'bg-[var(--primary)]' : 'bg-[var(--border)]'
              }`}
            />
            <span className="hidden font-mono text-[8px] text-[var(--text-muted)] sm:block">
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
