"use client";

import { useAppContext } from "@/contextApi/AppContext";
import { IoClose } from "react-icons/io5";
import { LuChevronDown } from "react-icons/lu";
import Link from "next/link";
import { useState } from "react";
import { categories, productsInCategory } from "@/data/products";
import { solutions } from "@/data/solutions";
import ProductIcon from "@/components/products/ProductIcon";
import { contacts } from "../../../contact";

const PLAIN_LINKS = [
  { label: "Suite", href: "/suite/" },
  { label: "Integrations", href: "/integrations/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Our Services", href: "https://www.fielmente.com" },
];

const MobileNav = () => {
  const { isMobileNavOpen, setIsMobileNavOpen } = useAppContext();
  const [openSection, setOpenSection] = useState<"products" | "solutions" | null>(null);
  const close = () => setIsMobileNavOpen(false);

  const toggle = (id: "products" | "solutions") => setOpenSection(openSection === id ? null : id);

  const accordionBtn = (id: "products" | "solutions", label: string) => (
    <button
      type="button"
      aria-expanded={openSection === id}
      onClick={() => toggle(id)}
      className="flex w-full items-center justify-between py-1 text-left text-base font-semibold"
    >
      {label}
      <LuChevronDown className={`size-5 transition-transform ${openSection === id ? "rotate-180" : ""}`} aria-hidden />
    </button>
  );

  return (
    <div
      className={`fixed top-0 h-dvh overflow-y-auto text-white bg-linear-to-t from-[#001631]/95 from-0% to-[#00060b]/95 to-40% backdrop-blur-md w-80 max-w-[88vw] z-50 ${
        isMobileNavOpen ? "right-0" : "-right-full"
      } transition-all duration-300`}
    >
      <div className="px-6 py-8">
        <button className="float-right" onClick={close} aria-label="Close menu">
          <IoClose size={24} />
        </button>

        <nav className="mt-10 flex flex-col gap-4">
          <div>
            {accordionBtn("products", "Products")}
            {openSection === "products" && (
              <div className="mt-3 space-y-4 border-l border-white/10 pl-3">
                {categories.map((c) => (
                  <div key={c.id}>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/45">{c.name}</p>
                    <ul className="mt-1.5 space-y-1">
                      {productsInCategory(c.id).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}/`} onClick={close} className="flex items-center gap-2.5 py-1.5 text-sm text-white/85">
                            <ProductIcon name={p.icon} className="size-4 text-blue-300" />
                            {p.menuName}
                            {p.status === "soon" && <span className="text-[10px] font-bold uppercase text-orange-300">Soon</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link href="/products/" onClick={close} className="inline-block text-sm font-semibold text-blue-300">
                  See all products →
                </Link>
              </div>
            )}
          </div>

          <div>
            {accordionBtn("solutions", "Solutions")}
            {openSection === "solutions" && (
              <ul className="mt-3 space-y-1 border-l border-white/10 pl-3">
                {solutions.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/solutions/${s.slug}/`} onClick={close} className="flex items-center gap-2.5 py-1.5 text-sm text-white/85">
                      <ProductIcon name={s.icon} className="size-4 text-orange-300" />
                      {s.menuName}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {PLAIN_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close} className="py-1 text-base font-semibold">
              {l.label}
            </a>
          ))}

          <div className="mt-4 grid gap-3 border-t border-white/10 pt-6">
            <a href={contacts.onboardingUrl} target="_blank" rel="noopener" className="rounded-lg bg-orange-500 px-4 py-3 text-center font-semibold">
              Start for free
            </a>
            <a href={contacts.WhatsAppCta} target="_blank" rel="noopener" className="rounded-lg bg-color-4 px-4 py-3 text-center font-semibold">
              Book a demo
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MobileNav;
