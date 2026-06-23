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
      className={`rounded border border-[var(--line)] bg-[var(--navy)]/70 backdrop-blur-sm ${className}`}
    >
      {!headerless && (
        <header className="border-b border-[var(--line)] px-4 py-4 sm:px-5">
          {sectionIndex ? (
            <SectionHead index={sectionIndex} title={title} tag={sectionTag} className="mb-0" />
          ) : (
            <h2 className="font-display text-sm font-semibold tracking-wide text-[var(--paper)]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={`text-xs text-[var(--haze-dim)] ${sectionIndex ? 'mt-2' : 'mt-1'}`}>
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
