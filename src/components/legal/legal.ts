import type { Metadata } from "next";

import { contacts } from "../../../contact";

/** Who "we" are on every policy page. Change it here and every page follows. */
export const COMPANY = {
  legalName: "Eazotel Technologies Private Limited",
  brand: "Eazotel",
  website: "https://eazotel.com",
  supportEmail: "support@eazotel.com",
  phone: contacts.phone_1,
  addressIndia: contacts.addressesInIndia[0]?.address ?? "",
  addressUae: contacts.addressOutSideIndia[0]?.address ?? "",
  /** the day the policies below were last changed */
  updated: "3 December 2026",
  updatedIso: "2026-12-03",
} as const;

/** Every policy page, in the order the "Related policies" list shows them. */
export const LEGAL_PAGES = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms-of-service/", label: "Terms of Service" },
  { href: "/refund-policy/", label: "Refund & Cancellation Policy" },
  { href: "/data-deletion/", label: "Data Deletion" },
  { href: "/contact-us/", label: "Contact Us" },
] as const;

export const GOOGLE_USER_DATA_POLICY =
  "https://developers.google.com/terms/api-services-user-data-policy";
export const GOOGLE_PERMISSIONS_PAGE =
  "https://myaccount.google.com/permissions";

/** The same metadata shape every policy page used, built once. `path` keeps its trailing slash. */
export function legalMetadata(
  path: string,
  title: string,
  description: string
): Metadata {
  const url = `${COMPANY.website}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { "en-US": url } },
    openGraph: {
      title,
      description,
      url,
      siteName: COMPANY.brand,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}
