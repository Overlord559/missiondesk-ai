import type { SupportMetrics as Metrics } from '../types';

interface SupportMetricsProps {
  metrics: Metrics;
}

const metricItems: { key: keyof Metrics; label: string }[] = [
  { key: 'openTickets', label: 'Open tickets' },
  { key: 'avgResolutionTime', label: 'Avg resolution time' },
  { key: 'repeatedIssuesThisWeek', label: 'Repeated issues this week' },
  { key: 'ticketsAutoTriaged', label: 'Tickets auto-triaged' },
  { key: 'topIssueCategory', label: 'Top issue category' },
  { key: 'escalationRate', label: 'Escalation rate' },
];

export function SupportMetrics({ metrics }: SupportMetricsProps) {
  return (
    <section id="screenshot-metrics" aria-label="Support Metrics">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Support Metrics
        </h2>
        <span className="font-mono text-xs text-slate-600">Rolling 7-day window · mock data</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {metricItems.map(({ key, label }) => (
          <div
            key={key}
            className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2.5 sm:px-4 sm:py-3"
          >
            <p className="text-[11px] leading-tight text-slate-500 sm:text-xs">{label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-slate-100 sm:text-xl">
              {metrics[key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
