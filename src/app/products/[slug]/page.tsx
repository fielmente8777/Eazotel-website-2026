import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { categories, productBySlug, products, relatedProducts } from "@/data/products";
import { solutions } from "@/data/solutions";
import PageHero, { HeroCtas } from "@/components/products/PageHero";
import ProductIcon from "@/components/products/ProductIcon";
import ProductCard from "@/components/products/ProductCard";
import WaitlistForm from "@/components/products/WaitlistForm";
import SuiteBand from "@/components/products/SuiteBand";
import Mockup from "@/components/products/Mockup";
import JsonLd, { SITE, breadcrumbLd, faqLd } from "@/components/products/JsonLd";
import { contacts } from "../../../../contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  const url = `${SITE}/products/${p.slug}/`;
  return {
    title: p.seo.title,
    description: p.seo.description,
    keywords: p.seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: p.seo.title,
      description: p.seo.description,
      url,
      siteName: "Eazotel",
      type: "website",
      images: [{ url: p.image.src, width: 2400, height: 1500, alt: p.image.alt }],
    },
    twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.description, images: [p.image.src] },
  };
}

/** Use-case labels that have their own solution page. */
const solutionFor = (who: string) =>
  solutions.find((s) => who.toLowerCase().startsWith(s.menuName.toLowerCase().split(" ")[0]));

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.category)!;
  const soon = p.status === "soon";
  const url = `${SITE}/products/${p.slug}/`;

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Eazotel ${p.menuName}`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Hotel software",
    operatingSystem: "Web",
    description: p.seo.description,
    url,
    image: `${SITE}${p.image.src}`,
    featureList: p.features.map((f) => f.title),
    publisher: { "@type": "Organization", name: "Eazotel", url: SITE },
  };

  return (
    <main className="bg-background-1">
      <JsonLd data={appLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: p.menuName, path: `/products/${p.slug}/` },
        ])}
      />
      <JsonLd data={faqLd(p.faqs)} />

      <PageHero
        crumbs={[{ name: "Products", href: "/products/" }, { name: cat.name, href: `/products/#${cat.id}` }, { name: p.menuName }]}
        eyebrow={p.hero.eyebrow}
        eyebrowIcon={<ProductIcon name={p.icon} className="size-4" />}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
      >
        {soon ? (
          <HeroCtas primary={{ label: "Join the waitlist", href: "#waitlist" }} secondary={{ label: "Talk to us", href: contacts.WhatsAppCta }} />
        ) : (
          <HeroCtas primary={{ label: "Start for free", href: contacts.onboardingUrl }} secondary={{ label: "Book a demo", href: contacts.WhatsAppCta }} />
        )}
        <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75">
          {p.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-2">
              <LuCheck className="size-4 text-emerald-400" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-12 max-w-6xl">
          <Mockup src={p.image.src} alt={p.image.alt} eager className="rounded-2xl ring-1 ring-white/10" />
          <p className="mt-3 text-xs text-white/40">Screens show sample data, not real guests.</p>
        </div>
      </PageHero>

      {/* Features */}
      <section className="max_width py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-color-4">Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">What you can do with {p.menuName}</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-main-border bg-white p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-color-4/10 text-color-4">
                <ProductIcon name={f.icon} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-tertiary">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {p.gallery?.map((g) => (
        <section key={g.src} className="max_width pb-16 md:pb-24">
          <figure className="overflow-hidden rounded-3xl bg-[#020208] p-3 md:p-5">
            <Mockup src={g.src} alt={g.alt} className="rounded-2xl" />
            <figcaption className="px-2 pt-4 text-center text-white/70">{g.caption}</figcaption>
          </figure>
        </section>
      ))}

      {/* How it works */}
      <section className="bg-white py-16 md:py-24">
        <div className="max_width">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-color-4">How it works</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">
              {soon ? "How early access will work" : "Up and running in three steps"}
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {p.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-background-1 p-6">
                <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-tertiary">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Use cases */}
      <section className="max_width py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-color-4">Who it&apos;s for</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">Built for every kind of property</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {p.useCases.map((u) => {
            const sol = solutionFor(u.who);
            return (
              <div key={u.who} className="flex flex-col rounded-2xl border border-main-border bg-white p-6">
                <h3 className="text-lg font-bold text-primary">{u.who}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-tertiary">{u.body}</p>
                {sol && (
                  <Link href={`/solutions/${sol.slug}/`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-color-4">
                    Eazotel for {sol.menuName.toLowerCase()} <LuArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {soon && (
        <section id="waitlist" className="max_width scroll-mt-28 pb-16 md:pb-24">
          <div className="grid gap-10 rounded-3xl bg-[#020208] p-8 text-white md:grid-cols-2 md:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-300">Early access</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Be first to try {p.menuName}</h2>
              <p className="mt-4 leading-relaxed text-white/70">
                {p.menuName} is in development. Join the waitlist and we&apos;ll reach out when early access opens for your property.
              </p>
            </div>
            <WaitlistForm productName={p.menuName} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-white py-16 md:py-24">
        <div className="max_width">
          <h2 className="text-center text-3xl font-bold tracking-tight text-primary md:text-4xl">Questions, answered</h2>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-main-border rounded-2xl border border-main-border bg-white">
            {p.faqs.map((f) => (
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

      {/* Related */}
      <section className="max_width py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">Works even better with</h2>
          <Link href="/products/" className="inline-flex items-center gap-1.5 font-semibold text-color-4">
            All products <LuArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts(p).map((r) => (
            <ProductCard key={r.slug} product={r} />
          ))}
        </div>
      </section>

      <SuiteBand />
    </main>
  );
}
