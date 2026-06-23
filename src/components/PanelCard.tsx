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
  stepLabel?: string;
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
  stepLabel,
}: PanelCardProps) {
  return (
    <section
      id={id}
      className={`overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] ${className}`}
    >
      {!headerless && (
        <header className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--surface-alt)] px-4 py-3.5 sm:px-5 sm:py-4">
          {stepLabel && (
            <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--primary)]">
              {stepLabel}
            </p>
          )}
          {sectionIndex ? (
            <SectionHead index={sectionIndex} title={title} tag={sectionTag} className="mb-0" />
          ) : (
            <h2 className="font-display text-base font-semibold text-[var(--text)] sm:text-[17px]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={`text-sm leading-relaxed text-[var(--text-muted)] ${sectionIndex ? 'mt-1.5' : 'mt-1'}`}>
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
