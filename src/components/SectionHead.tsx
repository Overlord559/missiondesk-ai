import type { ReactNode } from 'react';

interface SectionHeadProps {
  index?: string;
  title: string;
  tag?: string;
  className?: string;
  children?: ReactNode;
}

export function SectionHead({ index, title, tag, className = '', children }: SectionHeadProps) {
  return (
    <header className={`sec-head ${className}`}>
      {index && (
        <span className="sec-head__index font-mono" aria-hidden="true">
          {index}
        </span>
      )}
      <h2 className="sec-head__title font-display text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">
        {title}
      </h2>
      <span className="sec-head__rule" aria-hidden="true" />
      {tag && <span className="sec-head__tag font-mono">{tag}</span>}
      {children}
    </header>
  );
}
