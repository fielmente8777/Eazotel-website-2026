import type { Faq, IconKey } from "./products";

/** Solutions by property type: /solutions/<slug>/ */
export interface Solution {
  slug: string;
  name: string;
  menuName: string;
  icon: IconKey;
  tagline: string;
  seo: { title: string; description: string; keywords: string[] };
  hero: { eyebrow: string; title: string; subtitle: string };
  image: { src: string; alt: string };
  challenges: { title: string; body: string }[];
  /** Product slugs, most important first. */
  products: string[];
  journey: { title: string; body: string }[];
  faqs: Faq[];
}

export const solutions: Solution[] = [
  {
    slug: "resorts",
    name: "Eazotel for Resorts",
    menuName: "Resorts",
    icon: "palm",
    tagline: "Packages, weekends and weddings, all sold direct",
    seo: {
      title: "Resort Management & Marketing Software | Eazotel",
      description:
        "Eazotel helps resorts sell packages and weekends direct: one CRM for every enquiry, a WhatsApp inbox with an AI agent, a booking engine, campaigns and guest requests.",
      keywords: ["resort management software", "resort CRM", "resort booking engine", "resort marketing software", "software for resorts"],
    },
    hero: {
      eyebrow: "Solutions for resorts",
      title: "Sell more weekends and packages direct",
      subtitle:
        "Resorts get enquiries from ads, WhatsApp, calls and travel agents at once. Eazotel puts them in one place, answers fast and turns them into direct bookings.",
    },
    image: { src: "/products/hotel-crm.webp", alt: "Eazotel hotel CRM with leads from every channel (sample data)" },
    challenges: [
      { title: "Weekend enquiry rush", body: "Friday evenings bring more WhatsApp messages and calls than the team can answer, and slow replies lose bookings." },
      { title: "Packages are hard to sell on OTAs", body: "Meals, activities and celebrations don't fit neatly into online travel agency listings." },
      { title: "Quiet weekdays", body: "Mid-week and off-season dates stay empty unless you reach past guests directly." },
    ],
    products: ["whatsapp-crm", "hotel-crm", "hotel-booking-engine", "whatsapp-marketing", "google-ads-for-hotels", "guest-request-management"],
    journey: [
      { title: "Ads bring enquiries", body: "Meta and Google Ads leads land in the CRM with their campaign attached." },
      { title: "WhatsApp closes them", body: "Your team and the AI agent answer from one inbox and send the package." },
      { title: "Guests book and pay direct", body: "The booking engine and payment gateway confirm the stay." },
      { title: "Campaigns fill quiet dates", body: "WhatsApp and email offers bring past guests back mid-week." },
    ],
    faqs: [
      { q: "Can resorts sell packages, not just rooms?", a: "Yes. The booking engine supports stay packages with photos, inclusions, prices and validity dates." },
      { q: "We get most enquiries on WhatsApp. Is Eazotel a fit?", a: "Yes. The shared WhatsApp inbox, AI agent and WhatsApp campaigns are built for exactly that." },
      { q: "Do you also run ads for resorts?", a: "Eazotel is the software. Our sister company Fielmente runs Google and Meta ads for hotels and resorts if you want experts to manage them." },
    ],
  },
  {
    slug: "boutique-hotels",
    name: "Eazotel for Boutique Hotels",
    menuName: "Boutique hotels",
    icon: "hotel",
    tagline: "A small team that never misses an enquiry",
    seo: {
      title: "Software for Boutique Hotels: Website, CRM & Bookings | Eazotel",
      description:
        "Boutique hotels use Eazotel for a website they can update, a booking engine, an AI chatbot, a CRM and local SEO, so a small team wins more direct bookings.",
      keywords: ["boutique hotel software", "boutique hotel marketing", "boutique hotel booking engine", "small hotel software", "independent hotel software"],
    },
    hero: {
      eyebrow: "Solutions for boutique hotels",
      title: "Big-hotel tools for a small, busy team",
      subtitle:
        "A website you can update yourself, a booking engine, an AI chatbot and a CRM that catches every enquiry, so guests book with you instead of a travel agency.",
    },
    image: { src: "/products/website-builder.webp", alt: "Sample boutique hotel website built on Eazotel" },
    challenges: [
      { title: "Too many places to check", body: "Enquiries arrive by phone, WhatsApp, email and Instagram, and someone has to watch them all." },
      { title: "Guests find you, then book elsewhere", body: "They discover you on Google, then book through a travel agency that takes a commission." },
      { title: "A website nobody can update", body: "Offers and photos go stale because every change needs a developer." },
    ],
    products: ["hotel-website-builder", "hotel-booking-engine", "hotel-chatbot", "hotel-crm", "hotel-local-seo", "hotel-email-marketing"],
    journey: [
      { title: "Guests find you on Google", body: "Local SEO keeps you in the Maps 3-pack for your area." },
      { title: "Your website answers them", body: "Eazbot answers questions and captures their details." },
      { title: "They book direct", body: "The booking engine and payments sit on your own site." },
      { title: "They come back", body: "Email and WhatsApp offers invite past guests to return." },
    ],
    faqs: [
      { q: "We are a team of five. Is Eazotel too much?", a: "No. You can start with the apps you need and add more as you grow." },
      { q: "Can we keep our current website?", a: "You can use Eazotel's website builder or keep your site and use the other apps. Talk to us about what fits." },
    ],
  },
  {
    slug: "hotel-groups",
    name: "Eazotel for Hotel Groups",
    menuName: "Hotel groups & chains",
    icon: "building",
    tagline: "Every property's leads, calls and results in one view",
    seo: {
      title: "Software for Hotel Groups & Chains | Eazotel",
      description:
        "Run leads, WhatsApp, calls, bookings and marketing for several hotels from one dashboard. Eazotel keeps each property separate and gives owners the full picture.",
      keywords: ["hotel group software", "hotel chain CRM", "multi-property hotel software", "central reservations software", "hotel group marketing"],
    },
    hero: {
      eyebrow: "Solutions for hotel groups",
      title: "Run every property from one dashboard",
      subtitle:
        "Each hotel keeps its own leads, inbox, bookings and reports, while your central team and owners switch between properties and compare results.",
    },
    image: { src: "/products/analytics.webp", alt: "Eazotel analytics overview for a property (sample data)" },
    challenges: [
      { title: "No single view", body: "Each property uses its own tools, so owners never see the whole funnel." },
      { title: "Central reservations juggling numbers", body: "Calls and WhatsApp chats for different hotels arrive on different phones." },
      { title: "Ad spend without answers", body: "It is hard to tell which property's campaigns pay off." },
    ],
    products: ["hotel-crm", "hotel-analytics", "call-management", "whatsapp-crm", "reservation-desk", "google-ads-for-hotels"],
    journey: [
      { title: "One login, many properties", body: "Switch between hotels from the property selector." },
      { title: "Shared team, clear ownership", body: "Assign leads and chats so nothing is answered twice." },
      { title: "Compare results", body: "Leads, conversions, calls and ad results by property." },
      { title: "Scale what works", body: "Copy winning campaigns and packages across the group." },
    ],
    faqs: [
      { q: "Can each property have its own WhatsApp number and payment gateway?", a: "Yes. Each property connects its own channels and gateway account." },
      { q: "Is there a plan for groups?", a: "The Enterprise plan includes every app and unlimited properties. See the pricing page or talk to us." },
    ],
  },
  {
    slug: "homestays-villas",
    name: "Eazotel for Homestays & Villas",
    menuName: "Homestays & villas",
    icon: "house",
    tagline: "A website, bookings and payments without the hassle",
    seo: {
      title: "Software for Homestays & Villas: Website & Bookings | Eazotel",
      description:
        "Eazotel gives homestays and villas a website with a booking engine, online payments, a WhatsApp inbox and an AI chatbot, so owners take direct bookings with less effort.",
      keywords: ["homestay software", "villa booking software", "homestay booking engine", "villa rental website", "homestay management software"],
    },
    hero: {
      eyebrow: "Solutions for homestays & villas",
      title: "Take direct bookings without living on your phone",
      subtitle:
        "A proper website with a booking engine and online payments, a WhatsApp inbox your family or staff can share, and a chatbot that answers the usual questions.",
    },
    image: { src: "/products/payments.webp", alt: "Sample mobile checkout for a direct booking with online payment" },
    challenges: [
      { title: "Everything runs on one phone", body: "Bookings, payments and directions all go through the owner's personal WhatsApp." },
      { title: "Chasing payments", body: "Advance payments arrive as bank transfers and screenshots that need checking." },
      { title: "Dependence on rental platforms", body: "Most bookings come through platforms that take a share of every stay." },
    ],
    products: ["hotel-website-builder", "hotel-booking-engine", "hotel-payment-gateway", "whatsapp-crm", "hotel-chatbot", "hotel-local-seo"],
    journey: [
      { title: "Get a website", body: "Rooms, photos and policies on your own domain." },
      { title: "Answer automatically", body: "Eazbot and the WhatsApp AI agent handle routine questions." },
      { title: "Take payment at booking", body: "Guests pay by UPI, card or net banking." },
      { title: "Bring guests back", body: "Past guests hear about your offers first." },
    ],
    faqs: [
      { q: "I only have two villas. Can I use Eazotel?", a: "Yes. Eazotel works for single villas and small homestays as well as larger properties." },
      { q: "Do guests pay me directly?", a: "Yes. Payments go through your own gateway account, such as Razorpay, Paytm or PhonePe." },
    ],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
