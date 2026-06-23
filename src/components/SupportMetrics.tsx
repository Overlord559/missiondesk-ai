import type { SupportMetrics as Metrics } from '../types';
import { metricStyles } from '../utils/styles';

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
    <div aria-label="Support Metrics">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {metricItems.map(({ key, label }) => {
          const styles = metricStyles(key);
          return (
            <div
              key={key}
              className={`rounded-lg border px-3 py-3 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)] sm:px-4 ${styles.card}`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide leading-tight text-[var(--text-muted)] sm:text-[11px]">
                {label}
              </p>
              <p className={`mt-1.5 font-mono text-lg font-bold sm:text-xl ${styles.value}`}>
                {metrics[key]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
