const PROOF_ITEMS = [
  {
    title: 'IT support workflow knowledge',
    detail: 'Realistic tickets across email, VPN, AD, MFA, hardware, and permissions.',
  },
  {
    title: 'AI triage & product thinking',
    detail: 'Structured outputs — category, urgency, confidence, and recommended action.',
  },
  {
    title: 'TypeScript component architecture',
    detail: 'Typed mock data model with reusable panel components.',
  },
  {
    title: 'Enterprise dashboard UX',
    detail: 'Dense command-center layout inspired by internal ops tools.',
  },
  {
    title: 'Auditability & human-in-the-loop',
    detail: 'Every AI step logged; technician review before final action.',
  },
] as const;

const WORKFLOW_STEPS = [
  'Ticket intake',
  'AI triage',
  'Resolution draft',
  'SOP',
  'Escalation',
  'Audit log',
] as const;

export function DashboardHero() {
  return (
    <div id="screenshot-hero" className="space-y-5">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 ring-1 ring-blue-500/30">
                <svg
                  className="h-5 w-5 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl">
                  MissionDesk AI
                </h1>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  An AI service desk cockpit that turns IT tickets into triage, fixes, SOPs,
                  escalation decisions, metrics, and audit trails.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                Mock AI online
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-800/60 px-2.5 py-1 font-mono text-xs text-slate-400">
                v1 demo
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] space-y-4 px-4 sm:px-6 lg:px-8">
        <div
          role="note"
          className="rounded-lg border border-amber-500/25 bg-amber-500/5 px-4 py-3 sm:flex sm:items-start sm:gap-3"
        >
          <span className="mb-1 block shrink-0 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-400 sm:mb-0 sm:pt-0.5">
            Mock AI / Local Demo
          </span>
          <p className="text-sm leading-relaxed text-amber-100/80">
            This demo uses local mock data only. No real user data, no external AI calls, no
            API keys.
          </p>
        </div>

        <nav
          aria-label="Support workflow"
          className="hidden overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-2.5 sm:block"
        >
          <ol className="flex min-w-max items-center gap-1 text-xs text-slate-500">
            {WORKFLOW_STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-1">
                {i > 0 && <span className="px-1 text-slate-700" aria-hidden>/</span>}
                <span className={i === 0 ? 'text-slate-300' : ''}>{step}</span>
              </li>
            ))}
          </ol>
        </nav>

        <section aria-labelledby="proof-heading">
          <h2
            id="proof-heading"
            className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Built to demonstrate
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
            {PROOF_ITEMS.map(({ title, detail }) => (
              <li
                key={title}
                className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2.5"
              >
                <p className="text-xs font-medium text-slate-200">{title}</p>
                <p className="mt-1 text-[11px] leading-snug text-slate-500">{detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
