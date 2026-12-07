import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Semantic section with an accessible heading (h2) linked via aria-labelledby. */
export function Section({ id, title, children, className = "" }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      aria-labelledby={headingId}
      className={`w-full flex flex-col items-center ${className}`}
      id={id}
    >
      <h2 className="mt-8 mb-5 underline underline-offset-4" id={headingId}>
        {title}
      </h2>
      {children}
    </section>
  );
}
