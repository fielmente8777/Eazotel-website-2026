import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { categories, products, productsInCategory } from "@/data/products";
import PageHero, { HeroCtas } from "@/components/products/PageHero";
import ProductIcon from "@/components/products/ProductIcon";
import JsonLd, { SITE, breadcrumbLd } from "@/components/products/JsonLd";
import { contacts } from "../../../contact";

const TITLE = "Eazotel Suite: All-in-One Hotel Software for Direct Bookings";
const DESC =
  "The Eazotel Suite brings hotel CRM, WhatsApp, AI chatbot, booking engine, payments, marketing, SEO, website and analytics into one platform with one login and one guest record.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}/suite/` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}/suite/`, siteName: "Eazotel", type: "website", images: [{ url: "/products/suite.webp", width: 2400, height: 1500 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/products/suite.webp"] },
};

const FLOW = [
  { icon: "target", app: "Google & Meta ads", text: "A traveller clicks your ad" },
  { icon: "users", app: "Hotel CRM", text: "Their enquiry lands as a lead" },
  { icon: "message", app: "WhatsApp CRM", text: "Your team or AI replies in minutes" },
  { icon: "calendar", app: "Booking engine", text: "They book on your website" },
  { icon: "card", app: "Payments", text: "They pay at checkout" },
  { icon: "bell", app: "Guest requests", text: "Their stay runs smoothly" },
  { icon: "send", app: "WhatsApp & email", text: "They come back next season" },
] as const;

const WHY = [
  { title: "One login", body: "Every app lives in the same dashboard. No more switching between tools and tabs." },
  { title: "One guest record", body: "The lead from your ad is the same person who chats, books, pays and returns." },
  { title: "Numbers that connect", body: "See ad spend, leads, conversations and bookings side by side." },
  { title: "Grow at your pace", body: "Start free, add the apps you need, and pay only for what you use." },
];

export default function SuitePage() {
  const live = products.filter((p) => p.status === "live").length;
  return (
    <main className="bg-background-1">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Suite", path: "/suite/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Eazotel Suite",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Hotel software",
          operatingSystem: "Web",
          description: DESC,
          url: `${SITE}/suite/`,
          image: `${SITE}/products/suite.webp`,
          featureList: products.filter((p) => p.status === "live").map((p) => p.menuName),
          publisher: { "@type": "Organization", name: "Eazotel", url: SITE },
        }}
      />

      <PageHero
        eyebrow="Eazotel Suite"
        title="One platform for everything that fills your rooms"
        subtitle={`${live} apps for hotels, resorts, villas and groups, working as one: from the first ad click to the guest's next stay.`}
      >
        <HeroCtas primary={{ label: "See plans & pricing", href: "/pricing/" }} secondary={{ label: "Start for free", href: contacts.onboardingUrl }} />
        <div className="mx-auto mt-12 max-w-6xl">
          <Image src="/products/suite.webp" alt="Eazotel suite: analytics, WhatsApp inbox and booking engine (sample data)" width={2400} height={1500} sizes="(min-width: 1280px) 1152px, 100vw" loading="eager" fetchPriority="high" className="h-auto w-full" />
        </div>
      </PageHero>

      {/* Guest journey */}
      <section className="max_width py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-color-4">How it fits together</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">One guest, one journey, one platform</h2>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {FLOW.map((f, i) => (
            <li key={f.app} className="relative rounded-2xl border border-main-border bg-white p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-color-4/10 text-color-4">
                <ProductIcon name={f.icon} />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-orange-600">Step {i + 1}</p>
              <h3 className="mt-1 font-bold text-primary">{f.app}</h3>
              <p className="mt-1 text-sm leading-relaxed text-tertiary">{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why one suite */}
      <section className="bg-white py-16 md:py-24">
        <div className="max_width grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-color-4">Why one suite</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">Stop stitching tools together</h2>
            <p className="mt-4 text-lg leading-relaxed text-tertiary">
              Most hotels run ads in one tool, chats on a phone, bookings on another site and reports in a spreadsheet. Eazotel replaces the patchwork with one system your whole team uses.
            </p>
            <Link href="/pricing/" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-color-4">
              Compare plans <LuArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.title} className="rounded-2xl bg-background-1 p-6">
                <LuCheck className="size-6 text-emerald-600" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-primary">{w.title}</h3>
                <p className="mt-1.5 leading-relaxed text-tertiary">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everything included */}
      <section className="max_width py-16 md:py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight text-primary md:text-4xl">Everything in the suite</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.id} className="rounded-2xl border border-main-border bg-white p-6">
              <h3 className="text-lg font-bold text-primary">{c.name}</h3>
              <ul className="mt-4 space-y-2.5">
                {productsInCategory(c.id).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}/`} className="group flex items-center gap-3 text-secondary hover:text-color-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-color-4/10 text-color-4">
                        <ProductIcon name={p.icon} className="size-4" />
                      </span>
                      <span className="font-medium">{p.menuName}</span>
                      {p.status === "soon" && <span className="rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600">Soon</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="max_width pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#020208] px-8 py-12 text-center text-white md:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(600px 300px at 50% 0%, rgba(13,84,235,.45), transparent 70%)" }} />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Start free. Add apps as you grow.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
              Pick a plan for one property or take every app with Enterprise for your whole group. Upgrade any time from your dashboard.
            </p>
            <HeroCtas primary={{ label: "See plans & pricing", href: "/pricing/" }} secondary={{ label: "Book a demo", href: contacts.WhatsAppCta }} />
          </div>
        </div>
      </section>
    </main>
  );
}
