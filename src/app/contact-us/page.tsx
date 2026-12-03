import type { ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiShield } from "react-icons/fi";

import { Form1 } from "@/components/forms";
import {
  LegalShell,
  SupportEmail,
  TextLink,
} from "@/components/legal/LegalPage";
import { COMPANY, legalMetadata } from "@/components/legal/legal";
import { contacts } from "../../../contact";

export const metadata = legalMetadata(
  "/contact-us/",
  "Contact Us | Eazotel",
  "Contact Eazotel Technologies Private Limited for a demo, support, billing, privacy or grievance requests. Email, phone, WhatsApp and office addresses."
);

const india = contacts.addressesInIndia[0];
const uae = contacts.addressOutSideIndia[0];

/** One way to reach us: an icon, a label and the details. */
function ContactCard({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 gap-3 sm:gap-4 rounded-2xl border border-main-border bg-white p-4 sm:p-5 transition hover:border-color-4/40 hover:shadow-sm">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-color-4/10 text-xl text-color-4">
        {icon}
      </span>
      <div className="min-w-0 space-y-1">
        <p className="text-xs font-bold uppercase tracking-wide text-secondary">
          {label}
        </p>
        <div className="break-words text-primary">{children}</div>
      </div>
    </div>
  );
}

export default function ContactUsPage() {
  return (
    <LegalShell
      eyebrow="Contact us"
      title="Let's talk about your hotel"
      path="/contact-us/"
      dated={false}
      intro={
        <p>
          Questions about {COMPANY.brand}, a demo, your account, billing or your
          data? Send us a message, or reach us directly. We usually reply within
          one business day.
        </p>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8">
        <div className="min-w-0 space-y-4">
          <ContactCard icon={<FiMail aria-hidden />} label="Email">
            <SupportEmail />
            <p className="text-sm text-tertiary">
              Support, billing and privacy requests
            </p>
          </ContactCard>

          <ContactCard icon={<FiPhone aria-hidden />} label="Phone">
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="font-medium text-color-4 hover:underline"
            >
              {COMPANY.phone}
            </a>
          </ContactCard>

          <ContactCard icon={<FaWhatsapp aria-hidden />} label="WhatsApp">
            <TextLink href={contacts.WhatsAppCta}>
              Chat with us on WhatsApp
            </TextLink>
          </ContactCard>

          <ContactCard icon={<FiMapPin aria-hidden />} label="Offices">
            <p>
              <span className="font-semibold">India: </span>
              {india?.mapUrl ? (
                <TextLink href={india.mapUrl}>{india.address}</TextLink>
              ) : (
                india?.address
              )}
            </p>
            {uae?.address && (
              <p className="pt-1">
                <span className="font-semibold">United Arab Emirates: </span>
                {uae.address}
              </p>
            )}
          </ContactCard>

          <ContactCard
            icon={<FiShield aria-hidden />}
            label="Grievance Officer"
          >
            <p>
              Grievance Officer, {COMPANY.legalName}, {COMPANY.addressIndia}
            </p>
            <p className="pt-1">
              <SupportEmail subject="Grievance" />
            </p>
            <p className="pt-1 text-sm text-tertiary">
              We acknowledge complaints within 48 hours and resolve them within
              30 days. For refunds or deleting data, see our{" "}
              <TextLink href="/refund-policy/">
                Refund &amp; Cancellation Policy
              </TextLink>{" "}
              and <TextLink href="/data-deletion/">Data Deletion</TextLink>{" "}
              page.
            </p>
          </ContactCard>
        </div>

        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <Form1 />
        </div>
      </div>
    </LegalShell>
  );
}
