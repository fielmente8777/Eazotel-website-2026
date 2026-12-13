import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { categories, products, productsInCategory } from "@/data/products";
import ProductIcon from "@/components/products/ProductIcon";

/** Homepage overview of every Eazotel app, grouped like the Products menu. */
export default function ProductsGrid() {
  const live = products.filter((p) => p.status === "live").length;
  return (
    <section id="products" className="max_width scroll-mt-28 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-color-4">The Eazotel Suite</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-5xl">{live} apps. One login. Every direct booking.</h2>
        <p className="mt-4 text-lg leading-relaxed text-tertiary">
          Pick the apps you need today and add more as you grow. They share one guest record, so nothing falls through the gaps.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.id} className="rounded-2xl border border-main-border bg-white p-6">
            <h3 className="text-lg font-bold text-primary">{c.name}</h3>
            <p className="mt-1 text-sm text-tertiary">{c.blurb}</p>
            <ul className="mt-4 space-y-1">
              {productsInCategory(c.id).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}/`} className="group flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-background-1">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-color-4/10 text-color-4 group-hover:bg-color-4 group-hover:text-white">
                      <ProductIcon name={p.icon} className="size-4" />
                    </span>
                    <span className="flex-1 font-medium text-secondary group-hover:text-primary">{p.menuName}</span>
                    {p.status === "soon" ? (
                      <span className="rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600">Soon</span>
                    ) : (
                      <LuArrowRight className="size-4 text-tertiary opacity-0 transition group-hover:opacity-100" aria-hidden />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/products/" className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition hover:bg-secondary">
          See all products
        </Link>
        <Link href="/suite/" className="rounded-xl border border-main-border bg-white px-6 py-3.5 font-semibold text-primary transition hover:border-color-4">
          How the suite works
        </Link>
      </div>
    </section>
  );
}
