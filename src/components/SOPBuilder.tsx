import type { Ticket } from '../types';

interface SOPBuilderProps {
  ticket: Ticket;
}

export function SOPBuilder({ ticket }: SOPBuilderProps) {
  const { sop } = ticket;

  return (
    <div className="space-y-4">
      <div className="rounded border border-[var(--line)] bg-[var(--obsidian)]/40 px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--haze-dim)]">
          SOP title
        </p>
        <p className="mt-1 text-sm font-medium text-[var(--paper)]">{sop.title}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Symptoms" items={sop.symptoms} ordered={false} />
        <ListBlock title="Resolution steps" items={sop.resolutionSteps} ordered />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border border-[var(--signal)]/25 bg-[var(--signal-soft)] px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--signal)]">
            Escalation trigger
          </p>
          <p className="mt-1 text-sm text-[var(--haze)]">{sop.escalationTrigger}</p>
        </div>
        <div className="rounded border border-[var(--line)] bg-[var(--obsidian)]/40 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-wide text-[var(--haze-dim)]">
            Prevention note
          </p>
          <p className="mt-1 text-sm text-[var(--haze-dim)]">{sop.preventionNote}</p>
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
      <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--haze-dim)]">
        {title}
      </h3>
      <Tag className="space-y-1.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex gap-2 rounded border border-[var(--line)] bg-[var(--obsidian)]/30 px-3 py-2 text-sm text-[var(--haze)]"
          >
            {ordered && (
              <span className="font-mono text-xs text-[var(--haze-dim)]">{i + 1}.</span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </Tag>
    </div>
  );
}
