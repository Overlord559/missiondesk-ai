import type { ReactNode } from 'react';
import { SectionHead } from './SectionHead';

interface PanelCardProps {
  id?: string;
  sectionIndex?: string;
  sectionTag?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerless?: boolean;
}

export function PanelCard({
  id,
  sectionIndex,
  sectionTag,
  title,
  subtitle,
  children,
  className = '',
  headerless = false,
}: PanelCardProps) {
  return (
    <section
      id={id}
      className={`rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] ${className}`}
    >
      {!headerless && (
        <header className="border-b border-[var(--border)] px-4 py-3.5 sm:px-5">
          {sectionIndex ? (
            <SectionHead index={sectionIndex} title={title} tag={sectionTag} className="mb-0" />
          ) : (
            <h2 className="font-display text-sm font-semibold text-[var(--text)]">{title}</h2>
          )}
          {subtitle && (
            <p className={`text-xs text-[var(--text-muted)] ${sectionIndex ? 'mt-1.5' : 'mt-1'}`}>
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
