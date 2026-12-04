"use client";

/**
 * Building blocks of the CV-style page.
 *
 * The page follows the conventions of an academic homepage and a printed CV:
 * a section is a serif heading over a rule, an entry is a date column beside
 * its content, links are bracketed text ([PDF] [DOI]) rather than buttons, and
 * the owner's name is set bold inside every author list.
 */

import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="cv-section">
      <div className="measure">
        <h2 className="cv-h2">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="cv-h3">{children}</h3>;
}

/** Date column + content, the unit of every CV list. */
export function Entry({
  date,
  children,
  as: Tag = "div",
}: {
  date?: ReactNode;
  children: ReactNode;
  as?: "div" | "li";
}) {
  return (
    <Tag className="cv-entry">
      <div className="cv-date tabular">{date}</div>
      <div className="min-w-0">{children}</div>
    </Tag>
  );
}

/** APA author list with the site owner set bold; `*` marks the corresponding author. */
export function Authors({
  names,
  me,
  corresponding,
}: {
  names: string[];
  me: string;
  corresponding?: number;
}) {
  // Korean author lists are comma-separated; "&" is an English (APA) convention.
  const korean = names.every((n) => /[가-힣]/.test(n));
  const sep = (i: number) => {
    if (i === 0) return "";
    if (korean) return ", ";
    if (names.length === 2) return " & ";
    return i === names.length - 1 ? ", & " : ", ";
  };
  return (
    <>
      {names.map((n, i) => {
        const isMe = n.startsWith(me);
        return (
          <span key={n + i}>
            {sep(i)}
            {isMe ? <strong className="cv-me">{n}</strong> : n}
            {corresponding === i ? "*" : ""}
          </span>
        );
      })}
    </>
  );
}

/** [PDF] [DOI] style link set. */
export function BracketLinks({
  links,
}: {
  links: { label: string; href?: string; onClick?: () => void; active?: boolean }[];
}) {
  const items = links.filter((l) => l.href || l.onClick);
  if (items.length === 0) return null;
  return (
    <span className="cv-links">
      {items.map((l) =>
        l.href ? (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") || l.href.endsWith(".pdf") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            [{l.label}]
          </a>
        ) : (
          <button key={l.label} type="button" onClick={l.onClick} aria-live="polite">
            [{l.label}]
          </button>
        ),
      )}
    </span>
  );
}

/** Small uppercase tag for indexing, format or honour. */
export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "award" | "accent" }) {
  return <span className={`cv-tag cv-tag-${tone}`}>{children}</span>;
}
