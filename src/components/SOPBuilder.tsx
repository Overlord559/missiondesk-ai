import type { Ticket } from '../types';

interface SOPBuilderProps {
  ticket: Ticket;
}

export function SOPBuilder({ ticket }: SOPBuilderProps) {
  const { sop } = ticket;

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3">
        <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
          SOP title
        </p>
        <p className="mt-1 text-sm font-medium text-[var(--text)]">{sop.title}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Symptoms" items={sop.symptoms} ordered={false} />
        <ListBlock title="Resolution steps" items={sop.resolutionSteps} ordered />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-md border border-[var(--warning)]/25 bg-[var(--warning-soft)] px-4 py-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--warning)]">
            Escalation trigger
          </p>
          <p className="mt-1 text-sm text-[var(--text)]">{sop.escalationTrigger}</p>
        </div>
        <div className="rounded-md border border-[var(--success)]/25 bg-[var(--success-soft)] px-4 py-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--success)]">
            Prevention note
          </p>
          <p className="mt-1 text-sm text-[var(--text)]">{sop.preventionNote}</p>
        </div>
      </div>
    </div>
  );
}

function ListBlock({
  title,
  items,
  ordered,
}: {
  title: string;
  items: string[];
  ordered: boolean;
}) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <div>
      <h3 className="mb-2 text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
        {title}
      </h3>
      <Tag className="space-y-1.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
          >
            {ordered && (
              <span className="font-mono text-xs text-[var(--text-muted)]">{i + 1}.</span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </Tag>
    </div>
  );
}
