/** CSS-built mini dashboard preview — portfolio hero visual, no external assets. */
export function MissionDeskVisual() {
  return (
    <div
      className="visual-frame relative overflow-hidden rounded border border-[var(--line-strong)] bg-[var(--navy)] p-3 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)] sm:p-4"
      aria-hidden="true"
    >
      <span className="reticle pointer-events-none">
        <i className="reticle-tl" />
        <i className="reticle-tr" />
        <i className="reticle-bl" />
        <i className="reticle-br" />
      </span>

      <div className="mb-2 flex items-center justify-between border-b border-[var(--line)] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--haze-dim)]">
          MissionDesk · preview
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--signal)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)] shadow-[0_0_8px_var(--signal-glow)]" />
          Live triage
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2 text-[10px] leading-snug sm:gap-2.5 sm:text-[11px]">
        {/* Queue */}
        <div className="col-span-4 space-y-1.5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--haze-dim)]">Queue</p>
          <MiniTicket active title="Outlook won't open" id="1042" urgency="Med" />
          <MiniTicket title="VPN connection failed" id="1043" urgency="High" />
          <MiniTicket title="Account locked" id="1044" urgency="High" />
        </div>

        {/* Detail */}
        <div className="col-span-4 rounded border border-[var(--line)] bg-[var(--steel)]/60 p-2">
          <p className="font-mono text-[var(--signal)]">TKT-1042</p>
          <p className="mt-1 font-medium text-[var(--paper)]">Outlook won&apos;t open</p>
          <p className="mt-1 text-[var(--haze)]">Sarah Kim · Finance</p>
          <p className="mt-2 text-[var(--haze-dim)]">Crashes on launch — Win 11</p>
        </div>

        {/* Triage */}
        <div className="col-span-4 rounded border border-[var(--signal)]/25 bg-[var(--signal-soft)] p-2">
          <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--signal)]">AI Triage</p>
          <p className="mt-1 font-display text-2xl font-semibold text-[var(--paper)]">87%</p>
          <p className="text-[var(--haze)]">Email & Collaboration</p>
          <p className="mt-2 rounded border border-[var(--line)] bg-[var(--obsidian)]/50 px-1.5 py-1 font-mono text-[var(--signal)]">
            Resolve now
          </p>
        </div>
      </div>

      {/* Audit strip */}
      <div className="mt-2.5 flex items-center gap-1 border-t border-[var(--line)] pt-2">
        {['Received', 'Triage', 'Review', 'Draft', 'SOP', 'Logged'].map((step, i) => (
          <div key={step} className="flex flex-1 flex-col items-center gap-1">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                i <= 4 ? 'bg-[var(--signal)]' : 'bg-[var(--haze-dim)]'
              }`}
            />
            <span className="hidden font-mono text-[8px] text-[var(--haze-dim)] sm:block">{step}</span>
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
  return (
    <div
      className={`rounded border px-2 py-1.5 ${
        active
          ? 'border-[var(--signal)]/40 bg-[var(--signal-soft)]'
          : 'border-[var(--line)] bg-[var(--steel)]/40'
      }`}
    >
      <div className="flex justify-between font-mono text-[9px] text-[var(--haze-dim)]">
        <span>{id}</span>
        <span className={urgency === 'High' ? 'text-[var(--signal)]' : 'text-[var(--haze)]'}>
          {urgency}
        </span>
      </div>
      <p className="mt-0.5 text-[var(--paper)]">{title}</p>
    </div>
  );
}
