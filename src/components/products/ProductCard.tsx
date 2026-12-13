import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import type { Product } from "@/data/products";
import ProductIcon from "./ProductIcon";

/** Light card used on the all-products, suite and solution pages. */
export default function ProductCard({ product, tone = "light" }: { product: Product; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <Link
      href={`/products/${product.slug}/`}
      className={`group flex h-full flex-col rounded-2xl border p-5 transition duration-300 hover:-translate-y-0.5 ${
        dark
          ? "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
          : "border-main-border bg-white hover:border-color-4/40 hover:shadow-[0_12px_32px_-12px_rgba(13,84,235,0.25)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-11 place-items-center rounded-xl ${
            dark ? "bg-color-4/20 text-blue-300" : "bg-color-4/10 text-color-4"
          }`}
        >
          <ProductIcon name={product.icon} className="size-5" />
        </span>
        {product.status === "soon" && (
          <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-orange-600">
            Coming soon
          </span>
        )}
      </div>
      <h3 className={`mt-4 text-lg font-bold ${dark ? "text-white" : "text-primary"}`}>{product.menuName}</h3>
      <p className={`mt-1.5 flex-1 text-sm leading-relaxed ${dark ? "text-white/65" : "text-tertiary"}`}>{product.tagline}</p>
      <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? "text-blue-300" : "text-color-4"}`}>
        {product.status === "soon" ? "Join the waitlist" : "Explore"}
        <LuArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
