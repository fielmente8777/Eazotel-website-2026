import Link from "next/link";
import type { ReactNode } from "react";
import { LuChevronRight } from "react-icons/lu";

/** Dark hero that continues the site's fixed dark header. */
export default function PageHero({
  crumbs,
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  children,
  center = true,
}: {
  crumbs?: { name: string; href?: string }[];
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-[#020208] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 520px at 12% -10%, rgba(13,84,235,.38), transparent 62%), radial-gradient(760px 520px at 100% 105%, rgba(253,92,1,.20), transparent 60%), radial-gradient(520px 360px at 75% 0%, rgba(124,58,237,.14), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.07) 1px, transparent 1.2px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(circle at 50% 30%, #000 25%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 30%, #000 25%, transparent 75%)",
        }}
      />
      <div className={`relative max_width pt-10 pb-14 md:pt-14 md:pb-20 ${center ? "text-center" : ""}`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-1 text-sm text-white/55 ${center ? "justify-center" : ""}`}>
            {crumbs.map((c, i) => (
              <span key={c.name} className="inline-flex items-center gap-1">
                {i > 0 && <LuChevronRight className="size-3.5" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span className="text-white/80">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-semibold text-blue-200">
            {eyebrowIcon}
            {eyebrow}
          </p>
        )}
        <h1 className={`mt-5 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl ${center ? "mx-auto max-w-4xl" : "max-w-3xl"}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`mt-5 text-lg leading-relaxed text-white/70 md:text-xl ${center ? "mx-auto max-w-3xl" : "max-w-2xl"}`}>{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}

export function HeroCtas({ primary, secondary }: { primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  const ext = (h: string) => h.startsWith("http");
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <a
        href={primary.href}
        {...(ext(primary.href) ? { target: "_blank", rel: "noopener" } : {})}
        className="rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(253,92,1,.7)] transition hover:bg-orange-600"
      >
        {primary.label}
      </a>
      {secondary && (
        <a
          href={secondary.href}
          {...(ext(secondary.href) ? { target: "_blank", rel: "noopener" } : {})}
          className="rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 font-semibold text-white transition hover:bg-white/[0.12]"
        >
          {secondary.label}
        </a>
      )}
    </div>
  );
}
