import { contacts } from "../../../contact";

interface FooterLinksType {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}

interface WebsiteFooterDataType {
  logoSrc: string;
  description: string;
  listOfLinks: FooterLinksType[];
}

export const websiteFooterData: WebsiteFooterDataType = {
  logoSrc: "/logo.png",
  description:
    "All-in-one hotel CRM and marketing platform that turns enquiries into direct bookings.",
  listOfLinks: [
    {
      title: "Products",
      links: [
        { label: "Hotel CRM", href: "/products/hotel-crm/" },
        { label: "WhatsApp CRM", href: "/products/whatsapp-crm/" },
        { label: "AI website chatbot", href: "/products/hotel-chatbot/" },
        { label: "Booking engine", href: "/products/hotel-booking-engine/" },
        { label: "Website builder", href: "/products/hotel-website-builder/" },
        { label: "All products", href: "/products/" },
        { label: "Eazotel Suite", href: "/suite/" },
        { label: "Integrations", href: "/integrations/" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Resorts", href: "/solutions/resorts/" },
        { label: "Boutique hotels", href: "/solutions/boutique-hotels/" },
        { label: "Hotel groups", href: "/solutions/hotel-groups/" },
        { label: "Homestays & villas", href: "/solutions/homestays-villas/" },
      ],
    },
    {
      title: "Company",
      links: [
        {
          label: "Blogs",
          href: "/blogs",
        },
        {
          label: "Pricing",
          href: "/pricing",
        },
        {
          label: "Privacy Policy",
          href: "/privacy-policy/",
        },
        {
          label: "Terms of Service",
          href: "/terms-of-service/",
        },
        {
          label: "Refund & Cancellation",
          href: "/refund-policy/",
        },
        {
          label: "Data Deletion",
          href: "/data-deletion/",
        },
        {
          label: "Contact Us",
          href: "/contact-us/",
        },
        // {
        //   label: "Contact",
        //   href: "",
        // },
      ],
    },
    {
      title: "Get Started",
      links: [
        {
          label: "Book a demo",
          href: contacts.WhatsAppCta,
        },
        {
          label: "Our Services",
          href: "https://www.fielmente.com",
        },
        // {
        //   label: "Whatsapp",
        //   href: "",
        // },
      ],
    },
  ],
};
