"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";
import { categories, productsInCategory } from "@/data/products";
import { solutions } from "@/data/solutions";
import ProductIcon from "@/components/products/ProductIcon";

type MenuId = "products" | "solutions" | null;

const PLAIN_LINKS = [
  { label: "Integrations", href: "/integrations/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Our Services", href: "https://www.fielmente.com" },
];

/** Desktop navigation with the "Products" mega menu and "Solutions" menu (xl screens and up). */
export default function DesktopNav() {
  const [open, setOpen] = useState<MenuId>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  // Close the menu after navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const trigger = (id: Exclude<MenuId, null>, label: string) => (
    <button
      type="button"
      aria-expanded={open === id}
      aria-controls={`menu-${id}`}
      onClick={() => setOpen(open === id ? null : id)}
      onMouseEnter={() => enter(id)}
      onMouseLeave={leave}
      className={`inline-flex items-center gap-1 p-2.5 transition-colors duration-300 hover:text-blue-300 ${open === id ? "text-blue-300" : ""}`}
    >
      {label}
      <LuChevronDown className={`size-4 transition-transform ${open === id ? "rotate-180" : ""}`} aria-hidden />
    </button>
  );

  return (
    <>
      <ul className="hidden items-center gap-1 text-white xl:flex">
        <li>{trigger("products", "Products")}</li>
        <li>{trigger("solutions", "Solutions")}</li>
        {PLAIN_LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="block p-2.5 transition-colors duration-300 hover:text-blue-300">
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {open && (
        <div
          id={`menu-${open}`}
          onMouseEnter={() => enter(open)}
          onMouseLeave={leave}
          className="absolute left-0 right-0 top-full z-50 mt-2 hidden xl:block"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070b17]/95 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl">
            {open === "products" ? <ProductsPanel /> : <SolutionsPanel />}
          </div>
        </div>
      )}
    </>
  );
}

function ProductsPanel() {
  const columns: { ids: (typeof categories)[number]["id"][] }[] = [
    { ids: ["sales"] },
    { ids: ["bookings", "guest"] },
    { ids: ["marketing"] },
    { ids: ["website", "soon"] },
  ];
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_1fr_270px]">
      {columns.map((col, i) => (
        <div key={i} className="space-y-6 border-r border-white/[0.06] p-5">
          {col.ids.map((id) => {
            const cat = categories.find((c) => c.id === id)!;
            return (
              <div key={id}>
                <p className="px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">{cat.name}</p>
                <ul className="mt-2 space-y-0.5">
                  {productsInCategory(id).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}/`} className="group flex gap-3 rounded-xl px-2 py-2 transition hover:bg-white/[0.06]">
                        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-color-4/20 text-blue-300 group-hover:bg-color-4 group-hover:text-white">
                          <ProductIcon name={p.icon} className="size-4" />
                        </span>
                        <span>
                          <span className="flex items-center gap-2 text-sm font-semibold text-white">
                            {p.menuName}
                            {p.status === "soon" && (
                              <span className="rounded-full bg-orange-500/20 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-orange-300">Soon</span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-white/55">{p.tagline}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      ))}
      <div className="flex flex-col bg-white/[0.03] p-5">
        <Link href="/suite/" className="group block overflow-hidden rounded-xl border border-white/10 bg-[#020208]">
          <Image src="/products/suite.webp" alt="" width={480} height={300} className="h-auto w-full transition group-hover:scale-[1.03]" />
          <div className="p-4">
            <p className="text-sm font-bold">Eazotel Suite</p>
            <p className="mt-1 text-xs leading-snug text-white/60">Every app in one platform, with one login and one guest record.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-300">
              Explore the suite <LuArrowRight className="size-3.5" aria-hidden />
            </span>
          </div>
        </Link>
        <Link href="/products/" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
          See all products <LuArrowRight className="size-4" aria-hidden />
        </Link>
        <Link href="/integrations/" className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/[0.06]">
          Integrations <LuArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function SolutionsPanel() {
  return (
    <div className="grid grid-cols-[1fr_300px]">
      <div className="p-5">
        <p className="px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">By property type</p>
        <ul className="mt-2 grid grid-cols-2 gap-1">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}/`} className="group flex gap-3 rounded-xl px-2 py-3 transition hover:bg-white/[0.06]">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-orange-500/15 text-orange-300 group-hover:bg-orange-500 group-hover:text-white">
                  <ProductIcon name={s.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{s.menuName}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-white/55">{s.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white/[0.03] p-5">
        <p className="text-sm font-bold">Not sure where to start?</p>
        <p className="mt-1 text-xs leading-relaxed text-white/60">Tell us about your property and we&apos;ll suggest the apps that fit.</p>
        <Link href="/products/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300">
          Browse all products <LuArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
