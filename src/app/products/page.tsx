import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories, products, productsInCategory } from "@/data/products";
import { solutions } from "@/data/solutions";
import PageHero, { HeroCtas } from "@/components/products/PageHero";
import ProductCard from "@/components/products/ProductCard";
import ProductIcon from "@/components/products/ProductIcon";
import SuiteBand from "@/components/products/SuiteBand";
import JsonLd, { SITE, breadcrumbLd } from "@/components/products/JsonLd";
import { contacts } from "../../../contact";

const TITLE = "All Eazotel Products: Hotel CRM, WhatsApp, Booking Engine & More";
const DESC =
  "Explore every Eazotel app for hotels and resorts: hotel CRM, WhatsApp CRM and AI agent, website chatbot, booking engine, payments, marketing, SEO, website builder and analytics.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}/products/` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}/products/`, siteName: "Eazotel", type: "website", images: [{ url: "/products/suite.webp", width: 2400, height: 1500 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/products/suite.webp"] },
};

export default function ProductsPage() {
  const live = products.filter((p) => p.status === "live").length;
  return (
    <main className="bg-background-1">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Eazotel products",
          itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}/products/${p.slug}/` })),
        }}
      />

      <PageHero
        eyebrow={`${live} apps · one login`}
        title="Every app your hotel needs to sell more rooms direct"
        subtitle="From the first enquiry to the guest's next stay: CRM, WhatsApp, chatbot, booking engine, payments, marketing, SEO, website and analytics, built to work together."
      >
        <HeroCtas primary={{ label: "Start for free", href: contacts.onboardingUrl }} secondary={{ label: "Explore the suite", href: "/suite/" }} />
        <div className="mx-auto mt-12 max-w-6xl">
          <Image
            src="/products/suite.webp"
            alt="Eazotel dashboard screens: analytics, WhatsApp inbox and booking engine (sample data)"
            width={2400}
            height={1500}
            sizes="(min-width: 1280px) 1152px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
      </PageHero>

      {/* Category jump links */}
      <nav aria-label="Product categories" className="sticky top-[55px] z-30 border-b border-main-border bg-white/90 backdrop-blur md:top-[100px] lg:top-[90px]">
        <div className="max_width flex gap-2 overflow-x-auto py-3 text-sm font-semibold [scrollbar-width:none]">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full border border-main-border px-4 py-2 text-secondary transition hover:border-color-4 hover:text-color-4">
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      {categories.map((c) => (
        <section key={c.id} id={c.id} className="max_width scroll-mt-40 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">{c.name}</h2>
              <p className="mt-1 text-tertiary">{c.blurb}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productsInCategory(c.id).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ))}

      {/* By property type */}
      <section className="bg-white py-16 md:py-20">
        <div className="max_width">
          <h2 className="text-center text-3xl font-bold tracking-tight text-primary md:text-4xl">Find the right setup for your property</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}/`} className="group rounded-2xl border border-main-border bg-background-1 p-6 transition hover:border-color-4/40">
                <span className="grid size-11 place-items-center rounded-xl bg-orange-500/10 text-orange-600">
                  <ProductIcon name={s.icon} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary">{s.menuName}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-tertiary">{s.tagline}</p>
              </Link>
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
