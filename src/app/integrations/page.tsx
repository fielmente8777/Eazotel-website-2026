import type { Metadata } from "next";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  SiGmail, SiGoogle, SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole, SiGoogletagmanager, SiMeta,
  SiPaytm, SiPhonepe, SiRazorpay, SiWhatsapp,
} from "react-icons/si";
import PageHero, { HeroCtas } from "@/components/products/PageHero";
import SuiteBand from "@/components/products/SuiteBand";
import JsonLd, { SITE, breadcrumbLd } from "@/components/products/JsonLd";
import { contacts } from "../../../contact";

const TITLE = "Eazotel Integrations: WhatsApp, Meta, Google Ads, Razorpay & More";
const DESC =
  "Eazotel connects with WhatsApp Business, Meta lead ads, Google Ads, Google Analytics, Google Business Profile, Gmail, Exotel, Razorpay, Paytm and PhonePe to bring every hotel enquiry and booking into one place.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}/integrations/` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}/integrations/`, siteName: "Eazotel", type: "website", images: [{ url: "/products/suite.webp", width: 2400, height: 1500 }] },
};

type Integration = { name: string; icon?: IconType; color: string; text: string; product?: string };

const GROUPS: { title: string; items: Integration[] }[] = [
  {
    title: "Messaging & calls",
    items: [
      { name: "WhatsApp Business", icon: SiWhatsapp, color: "#25D366", text: "Shared inbox, AI agent, templates and campaigns on the official WhatsApp Business Platform.", product: "whatsapp-crm" },
      { name: "Exotel", color: "#1a73e8", text: "Call logging, recordings and click-to-call for your business number.", product: "call-management" },
      { name: "Gmail", icon: SiGmail, color: "#EA4335", text: "Sync your inbox and turn guest enquiries from Gmail into CRM leads.", product: "hotel-crm" },
    ],
  },
  {
    title: "Ads & leads",
    items: [
      { name: "Meta lead ads", icon: SiMeta, color: "#0866FF", text: "Facebook and Instagram lead forms arrive as CRM leads with the campaign name.", product: "meta-ads-for-hotels" },
      { name: "Meta page insights", icon: SiMeta, color: "#0866FF", text: "Followers, reach, impressions and top posts for your Facebook page.", product: "meta-ads-for-hotels" },
      { name: "Google Ads", icon: SiGoogleads, color: "#4285F4", text: "Spend, clicks, conversions and ROAS by campaign, ad group and ad.", product: "google-ads-for-hotels" },
    ],
  },
  {
    title: "Search & analytics",
    items: [
      { name: "Google Analytics 4", icon: SiGoogleanalytics, color: "#E37400", text: "Users, sessions, page views and traffic sources inside your dashboard.", product: "hotel-analytics" },
      { name: "Google Business Profile", icon: SiGoogle, color: "#4285F4", text: "Connect your Business Profile alongside local SEO tracking.", product: "hotel-local-seo" },
      { name: "Google Search Console", icon: SiGooglesearchconsole, color: "#458CF5", text: "Verify your Eazotel website with Search Console from the CMS.", product: "hotel-website-builder" },
      { name: "Google Tag Manager", icon: SiGoogletagmanager, color: "#246FDB", text: "Add your GTM container to your Eazotel website in settings.", product: "hotel-website-builder" },
      { name: "Website tracking", color: "#0D54EB", text: "Add the Eazotel tracking code to your website to see engagement.", product: "hotel-analytics" },
    ],
  },
  {
    title: "Payments",
    items: [
      { name: "Razorpay", icon: SiRazorpay, color: "#0C2451", text: "Take booking payments by UPI, card and net banking.", product: "hotel-payment-gateway" },
      { name: "Paytm", icon: SiPaytm, color: "#00BAF2", text: "Use your Paytm gateway for booking engine payments.", product: "hotel-payment-gateway" },
      { name: "PhonePe", icon: SiPhonepe, color: "#5F259F", text: "Use your PhonePe gateway for booking engine payments.", product: "hotel-payment-gateway" },
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <main className="bg-background-1">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Integrations", path: "/integrations/" }])} />
      <PageHero
        eyebrow="Integrations"
        title="Connect the tools your hotel already uses"
        subtitle="Bring WhatsApp, ads, analytics, calls and payments into one dashboard. Connect each one from Integrations in a few minutes."
      >
        <HeroCtas primary={{ label: "Start for free", href: contacts.onboardingUrl }} secondary={{ label: "Ask about an integration", href: contacts.WhatsAppCta }} />
      </PageHero>

      {GROUPS.map((g) => (
        <section key={g.title} className="max_width py-10 md:py-14">
          <h2 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">{g.title}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((it) => {
              const Icon = it.icon;
              const card = (
                <>
                  <span className="grid size-12 place-items-center rounded-xl border border-main-border bg-white" style={{ color: it.color }}>
                    {Icon ? <Icon className="size-6" aria-hidden /> : <span className="text-lg font-extrabold">{it.name[0]}</span>}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-primary">{it.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-tertiary">{it.text}</p>
                  {it.product && <span className="mt-4 text-sm font-semibold text-color-4">See how it works →</span>}
                </>
              );
              return it.product ? (
                <Link key={it.name} href={`/products/${it.product}/`} className="flex flex-col rounded-2xl border border-main-border bg-white p-6 transition hover:border-color-4/40">
                  {card}
                </Link>
              ) : (
                <div key={it.name} className="flex flex-col rounded-2xl border border-main-border bg-white p-6">
                  {card}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className="max_width py-10">
        <p className="rounded-2xl border border-dashed border-main-border bg-white p-6 text-center text-tertiary">
          Need another tool connected, such as a different payment gateway or phone provider?{" "}
          <a href={contacts.WhatsAppCta} target="_blank" rel="noopener" className="font-semibold text-color-4">Tell us on WhatsApp</a>.
        </p>
      </section>

      <div className="pt-10">
        <SuiteBand />
      </div>
    </main>
  );
}
