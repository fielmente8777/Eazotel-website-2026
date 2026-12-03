import Link from "next/link";
import type { ReactNode } from "react";
import { FiArrowRight, FiCalendar } from "react-icons/fi";

import { COMPANY, LEGAL_PAGES } from "./legal";

export interface LegalSection {
  /** anchor, e.g. "google-user-data" (links in the contents list jump here) */
  id: string;
  title: string;
  body: ReactNode;
}

interface ShellProps {
  /** the small blue label above the title */
  eyebrow?: string;
  title: string;
  /** where this page lives, so it is left out of "Related policies" */
  path: string;
  intro: ReactNode;
  /** show "Last updated" under the title */
  dated?: boolean;
  children: ReactNode;
}

/**
 * The page frame every policy page shares, in the site's look (as on Pricing): light grey
 * background, blue label, dark title, white cards, and links to the other policies at the end
 * (reviewers from Google, Meta and payment providers look for these links).
 */
export function LegalShell({
  eyebrow = "Legal",
  title,
  path,
  intro,
  dated = true,
  children,
}: ShellProps) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background-1">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-color-4">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-5xl">
            {title}
          </h1>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-tertiary md:text-lg">
            {intro}
          </div>
          {dated && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-main-border bg-white px-4 py-1.5 text-sm text-secondary">
              <FiCalendar aria-hidden className="text-color-4" />
              Last updated{" "}
              <time dateTime={COMPANY.updatedIso}>{COMPANY.updated}</time>
            </p>
          )}
        </header>

        <div className="mt-12">{children}</div>

        <RelatedPolicies path={path} />
      </div>
    </div>
  );
}

interface LegalPageProps extends Omit<ShellProps, "children"> {
  sections: LegalSection[];
}

/** A policy page: the shell, a contents list (pinned beside the text on wide screens) and numbered sections. */
export function LegalPage({ sections, ...shell }: LegalPageProps) {
  return (
    <LegalShell {...shell}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          {/* phones: a fold-out list, so the text starts near the top */}
          <details className="rounded-2xl border border-main-border bg-white p-4 lg:hidden">
            <summary className="cursor-pointer font-semibold text-primary">
              On this page
            </summary>
            <Contents sections={sections} />
          </details>
          <nav
            aria-label="On this page"
            className="hidden rounded-2xl border border-main-border bg-white p-5 lg:block"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-secondary">
              On this page
            </p>
            <Contents sections={sections} />
          </nav>
        </aside>

        <article className="min-w-0 break-words rounded-2xl border border-main-border bg-white p-5 text-secondary leading-relaxed sm:p-6 md:p-10">
          <div className="space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 space-y-4">
                <h2 className="flex items-start gap-3 text-xl font-semibold text-primary md:text-2xl">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-color-4/10 text-sm font-bold text-color-4">
                    {i + 1}
                  </span>
                  {s.title}
                </h2>
                <div className="space-y-4 md:pl-11">{s.body}</div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </LegalShell>
  );
}

function Contents({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="mt-3 space-y-1 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="flex gap-2 rounded-lg px-2 py-1.5 text-secondary transition hover:bg-background-1 hover:text-color-4"
          >
            <span className="w-5 shrink-0 text-tertiary">{i + 1}.</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function RelatedPolicies({ path }: { path: string }) {
  return (
    <footer className="mt-12 break-words rounded-2xl border border-main-border bg-white p-5 sm:p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-wide text-secondary">
        Related policies
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {LEGAL_PAGES.filter((p) => p.href !== path).map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="group inline-flex items-center gap-2 rounded-full border border-main-border px-4 py-2 text-sm font-medium text-primary transition hover:border-color-4 hover:text-color-4"
            >
              {p.label}
              <FiArrowRight
                aria-hidden
                className="transition group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-main-border pt-4 text-sm text-tertiary">
        {COMPANY.legalName} · {COMPANY.addressIndia} ·{" "}
        <a
          href={`mailto:${COMPANY.supportEmail}`}
          className="text-color-4 hover:underline"
        >
          {COMPANY.supportEmail}
        </a>
      </p>
    </footer>
  );
}

/** A bulleted list with the site's blue markers. */
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-color-4"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A table in the site's card style; scrolls sideways on small screens. */
export function LegalTable({
  head,
  rows,
}: {
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="max-w-full overflow-x-auto rounded-xl border border-main-border">
      <table className="w-full min-w-[34rem] text-sm">
        <thead className="bg-background-1 text-left text-primary">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-main-border">
          {rows.map((row, r) => (
            <tr key={r} className="align-top">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-3 ${c === 0 ? "font-medium text-primary" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A highlighted note, e.g. Google's Limited Use statement. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-color-4/30 bg-color-4/5 p-4 text-primary md:p-5">
      {children}
    </div>
  );
}

/** A small bold label above a list, inside a section. */
export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-semibold text-primary">{children}</h3>;
}

/** A link inside policy text (same tab for our pages, new tab for others). */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const className = "font-medium text-color-4 hover:underline";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

/** An outside link that opens in a new tab. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <TextLink href={href}>{children}</TextLink>;
}

/** The support email as a link. */
export function SupportEmail({ subject }: { subject?: string }) {
  const href = `mailto:${COMPANY.supportEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <a href={href} className="font-medium text-color-4 hover:underline">
      {COMPANY.supportEmail}
    </a>
  );
}
