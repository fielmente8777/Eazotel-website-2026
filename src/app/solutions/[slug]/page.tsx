import type { Metadata } from "next";
import Mockup from "@/components/products/Mockup";
import { notFound } from "next/navigation";
import { productBySlug, type Product } from "@/data/products";
import { solutionBySlug, solutions } from "@/data/solutions";
import PageHero, { HeroCtas } from "@/components/products/PageHero";
import ProductCard from "@/components/products/ProductCard";
import ProductIcon from "@/components/products/ProductIcon";
import SuiteBand from "@/components/products/SuiteBand";
import JsonLd, { SITE, breadcrumbLd, faqLd } from "@/components/products/JsonLd";
import { contacts } from "../../../../contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) return {};
  const url = `${SITE}/solutions/${s.slug}/`;
  return {
    title: s.seo.title,
    description: s.seo.description,
    keywords: s.seo.keywords,
    alternates: { canonical: url },
    openGraph: { title: s.seo.title, description: s.seo.description, url, siteName: "Eazotel", type: "website", images: [{ url: s.image.src, width: 2400, height: 1500, alt: s.image.alt }] },
    twitter: { card: "summary_large_image", title: s.seo.title, description: s.seo.description, images: [s.image.src] },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) notFound();
  const apps = s.products.map(productBySlug).filter((x): x is Product => Boolean(x));

  return (
    <main className="bg-background-1">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: `/solutions/${s.slug}/` },
          { name: s.menuName, path: `/solutions/${s.slug}/` },
        ])}
      />
      <JsonLd data={faqLd(s.faqs)} />

      <PageHero
        crumbs={[{ name: "Solutions" }, { name: s.menuName }]}
        eyebrow={s.hero.eyebrow}
        eyebrowIcon={<ProductIcon name={s.icon} className="size-4" />}
        title={s.hero.title}
        subtitle={s.hero.subtitle}
      >
        <HeroCtas primary={{ label: "Start for free", href: contacts.onboardingUrl }} secondary={{ label: "Book a demo", href: contacts.WhatsAppCta }} />
        <div className="mx-auto mt-12 max-w-6xl">
          <Mockup src={s.image.src} alt={s.image.alt} eager className="rounded-2xl ring-1 ring-white/10" />
          <p className="mt-3 text-xs text-white/40">Screens show sample data, not real guests.</p>
        </div>
      </PageHero>

      <section className="max_width py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-color-4">The problem</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">What gets in the way of direct bookings</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {s.challenges.map((c, i) => (
            <div key={c.title} className="rounded-2xl border border-main-border bg-white p-6">
              <span className="text-sm font-bold text-orange-600">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-primary">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-tertiary">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max_width">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-color-4">How Eazotel helps</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">From first enquiry to next stay</h2>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {s.journey.map((j, i) => (
              <li key={j.title} className="rounded-2xl bg-background-1 p-6">
                <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold text-primary">{j.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-tertiary">{j.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max_width py-16 md:py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight text-primary md:text-4xl">The apps {s.menuName.toLowerCase()} use most</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max_width">
          <h2 className="text-center text-3xl font-bold tracking-tight text-primary md:text-4xl">Questions, answered</h2>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-main-border rounded-2xl border border-main-border">
            {s.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary">
                  {f.q}
                  <span className="text-xl text-tertiary transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-tertiary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-16">
        <SuiteBand />
      </div>
    </main>
  );
}
