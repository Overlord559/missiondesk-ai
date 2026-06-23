import type { ReactNode } from 'react';

interface PanelCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function PanelCard({ title, subtitle, children, className = '' }: PanelCardProps) {
  return (
    <section
      className={`rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm ${className}`}
    >
      <header className="border-b border-slate-800 px-4 py-3 sm:px-5">
        <h2 className="text-sm font-semibold tracking-wide text-slate-100">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
