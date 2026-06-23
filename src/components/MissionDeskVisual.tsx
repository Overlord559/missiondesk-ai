/** CSS-built mini dashboard preview — enterprise product screenshot frame. */
export function MissionDeskVisual() {
  return (
    <div
      className="visual-frame overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-md)] sm:p-4"
      aria-hidden="true"
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-[var(--border)] pb-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
          MissionDesk · preview
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-[var(--success)]/30 bg-[var(--success-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--success)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
          Live triage
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2 text-[10px] leading-snug sm:gap-2.5 sm:text-[11px]">
        <div className="col-span-4 space-y-1.5">
          <p className="font-mono text-[9px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Queue
          </p>
          <MiniTicket active title="Outlook won't open" id="1042" urgency="Med" />
          <MiniTicket title="VPN connection failed" id="1043" urgency="High" />
          <MiniTicket title="Account locked" id="1044" urgency="High" />
        </div>

        <div className="col-span-4 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-2">
          <p className="font-mono text-[var(--primary)]">TKT-1042</p>
          <p className="mt-1 font-medium text-[var(--text)]">Outlook won&apos;t open</p>
          <p className="mt-1 text-[var(--text-muted)]">Sarah Kim · Finance</p>
          <p className="mt-2 text-[var(--text-muted)]">Crashes on launch — Win 11</p>
        </div>

        <div className="col-span-4 rounded-md border border-[var(--success)]/25 bg-[var(--success-soft)] p-2">
          <p className="font-mono text-[9px] font-medium uppercase tracking-wider text-[var(--success)]">
            AI Triage
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-[var(--success)]">87%</p>
          <p className="text-[var(--text-muted)]">Email & Collaboration</p>
          <p className="mt-2 rounded border border-[var(--success)]/30 bg-[var(--surface)] px-1.5 py-1 font-mono text-[var(--success)]">
            Resolve now
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-1 border-t border-[var(--border)] pt-2">
        {['Received', 'Triage', 'Review', 'Draft', 'SOP', 'Logged'].map((step, i) => (
          <div key={step} className="flex flex-1 flex-col items-center gap-1">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                i < 5
                  ? 'bg-[var(--success)]'
                  : i === 5
                    ? 'bg-[var(--primary)]'
                    : 'bg-[var(--border)]'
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

function MiniTicket({
  title,
  id,
  urgency,
  active = false,
}: {
  title: string;
  id: string;
  urgency: string;
  active?: boolean;
}) {
  const urgencyClass =
    urgency === 'High'
      ? 'text-[var(--danger)]'
      : urgency === 'Med'
        ? 'text-[var(--warning)]'
        : 'text-[var(--text-muted)]';

  return (
    <div
      className={`rounded-md border px-2 py-1.5 ${
        active
          ? 'border-[var(--primary)]/30 bg-[var(--primary-soft)]'
          : 'border-[var(--border)] bg-[var(--surface)]'
      }`}
    >
      <div className="flex justify-between font-mono text-[9px] text-[var(--text-muted)]">
        <span>{id}</span>
        <span className={urgencyClass}>{urgency}</span>
      </div>
      <p className="mt-0.5 text-[var(--text)]">{title}</p>
    </div>
  );
}
