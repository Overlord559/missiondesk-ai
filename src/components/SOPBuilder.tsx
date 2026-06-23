import type { Ticket } from '../types';

interface SOPBuilderProps {
  ticket: Ticket;
}

export function SOPBuilder({ ticket }: SOPBuilderProps) {
  const { sop } = ticket;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-3">
        <p className="text-xs text-slate-500">SOP title</p>
        <p className="mt-1 text-sm font-medium text-slate-100">{sop.title}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Symptoms" items={sop.symptoms} ordered={false} />
        <ListBlock title="Resolution steps" items={sop.resolutionSteps} ordered />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs font-medium text-amber-400/80">Escalation trigger</p>
          <p className="mt-1 text-sm text-slate-300">{sop.escalationTrigger}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-3">
          <p className="text-xs text-slate-500">Prevention note</p>
          <p className="mt-1 text-sm text-slate-400">{sop.preventionNote}</p>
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
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </h3>
      <Tag className="space-y-1.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex gap-2 rounded border border-slate-800 bg-slate-950/30 px-3 py-2 text-sm text-slate-300"
          >
            {ordered && (
              <span className="font-mono text-xs text-slate-500">{i + 1}.</span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </Tag>
    </div>
  );
}
