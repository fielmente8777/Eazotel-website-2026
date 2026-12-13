/**
 * Eazotel product catalogue: one entry per product page (/products/<slug>/).
 * Drives the header mega menu, the all-products page, product pages, solutions and the sitemap.
 * Feature claims here must match what the dashboard actually does; mockups use sample data only.
 */

export type IconKey =
  | "users" | "message" | "bot" | "phone" | "calendar" | "card" | "desk" | "bell" | "send" | "mail"
  | "meta" | "target" | "pin" | "globe" | "chart" | "mic" | "phonecall" | "upload" | "tag" | "clock"
  | "search" | "layout" | "bed" | "shield" | "sparkles" | "languages" | "workflow" | "package" | "trend"
  | "plug" | "hotel" | "palm" | "building" | "house" | "layers" | "check";

export type CategoryId = "sales" | "bookings" | "marketing" | "website" | "guest" | "soon";

export interface ProductCategory {
  id: CategoryId;
  name: string;
  blurb: string;
}

export interface Feature {
  icon: IconKey;
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Short label for menus and cards. */
  menuName: string;
  category: CategoryId;
  status: "live" | "soon";
  icon: IconKey;
  /** One line under the name in menus and cards. */
  tagline: string;
  seo: { title: string; description: string; keywords: string[] };
  hero: { eyebrow: string; title: string; subtitle: string };
  image: { src: string; alt: string };
  gallery?: { src: string; alt: string; caption: string }[];
  highlights: string[];
  features: Feature[];
  steps: { title: string; body: string }[];
  useCases: { who: string; body: string }[];
  faqs: Faq[];
  related: string[];
}

export const categories: ProductCategory[] = [
  { id: "sales", name: "Sales & conversations", blurb: "Capture every enquiry and turn it into a booking." },
  { id: "bookings", name: "Bookings & payments", blurb: "Take direct bookings and payments on your own site." },
  { id: "marketing", name: "Marketing", blurb: "Fill rooms with campaigns, ads and search." },
  { id: "website", name: "Website & analytics", blurb: "Your hotel website and the numbers behind it." },
  { id: "guest", name: "Guest experience", blurb: "Look after guests once they arrive." },
  { id: "soon", name: "Coming soon", blurb: "New AI tools in development." },
];

const img = (slug: string) => `/products/${slug}.webp`;

export const products: Product[] = [
  // ───────────────────────── Sales & conversations ─────────────────────────
  {
    slug: "hotel-crm",
    name: "Hotel CRM",
    menuName: "Hotel CRM",
    category: "sales",
    status: "live",
    icon: "users",
    tagline: "Every enquiry from every channel in one list",
    seo: {
      title: "Hotel CRM Software for Direct Bookings | Eazotel",
      description:
        "Eazotel's hotel CRM brings enquiries from WhatsApp, Meta, Google Ads, your website and chatbot into one list, so your team follows up fast and wins more direct bookings.",
      keywords: ["hotel CRM", "hotel CRM software", "CRM for hotels", "hotel lead management", "resort CRM"],
    },
    hero: {
      eyebrow: "Hotel CRM",
      title: "Every enquiry, every channel, one hotel CRM",
      subtitle:
        "Leads from WhatsApp, Meta ads, Google Ads, your website form and your chatbot land in one list. Your team sees who asked, where they came from and what happens next.",
    },
    image: { src: img("hotel-crm"), alt: "Eazotel hotel CRM showing leads from WhatsApp, Meta, Google Ads, webform and Eazbot (sample data)" },
    highlights: ["Leads from 5+ channels in one list", "Stages from open to converted", "Import CSV, export to Excel"],
    features: [
      { icon: "layers", title: "All sources in one place", body: "WhatsApp, Meta lead forms, Google Ads, website forms, Eazbot chats and Gmail enquiries arrive as leads with their source attached." },
      { icon: "workflow", title: "Stages that match how hotels sell", body: "Move each lead from open to hot, follow up, converted or not interested, and see your pipeline at a glance." },
      { icon: "search", title: "Find anyone in seconds", body: "Search by name, phone or email, filter by date range, source or stage, and see leads with or without notes." },
      { icon: "upload", title: "Import and export", body: "Bring in an old guest list from CSV and export any view to Excel for reports or audits." },
      { icon: "users", title: "Assign to your team", body: "Give each lead an owner so nobody replies twice and no enquiry is left waiting." },
      { icon: "chart", title: "Source reports", body: "See which channel brings the most leads and the most conversions, so you spend where it pays." },
    ],
    steps: [
      { title: "Connect your channels", body: "Link WhatsApp, Meta, Google Ads and your website form from Integrations. It takes minutes." },
      { title: "Leads arrive on their own", body: "Every new enquiry appears in All Leads with its source, campaign and time." },
      { title: "Follow up and convert", body: "Your team replies, adds notes and moves each lead to the right stage until it books." },
    ],
    useCases: [
      { who: "Resorts", body: "Track weekend, wedding and group enquiries that arrive from ads and WhatsApp at the same time." },
      { who: "Boutique hotels", body: "A small team sees every enquiry in one place instead of three phones and two inboxes." },
      { who: "Hotel groups", body: "Each property's leads stay separate, while owners see the whole picture." },
    ],
    faqs: [
      { q: "Which channels can send leads into the Eazotel CRM?", a: "WhatsApp, Meta (Facebook and Instagram) lead forms, Google Ads, your website forms, the Eazbot website chatbot and Gmail enquiries. You can also add leads by hand or import a CSV file." },
      { q: "Can I move my existing guest list into Eazotel?", a: "Yes. Import a CSV file from the All Leads screen, and export any list to Excel whenever you need it." },
      { q: "Does it work for more than one property?", a: "Yes. Each property has its own leads, and you can switch between properties from the dashboard." },
      { q: "Is the CRM made only for hotels?", a: "It is built for hospitality: resorts, hotels, villas, homestays and hotel groups. Stages, sources and reports follow how hotels sell rooms." },
    ],
    related: ["whatsapp-crm", "hotel-chatbot", "meta-ads-for-hotels", "hotel-analytics"],
  },
  {
    slug: "whatsapp-crm",
    name: "WhatsApp CRM for Hotels",
    menuName: "WhatsApp CRM & AI Agent",
    category: "sales",
    status: "live",
    icon: "message",
    tagline: "A shared WhatsApp inbox with an AI sales agent",
    seo: {
      title: "WhatsApp CRM for Hotels with AI Sales Agent | Eazotel",
      description:
        "Answer every guest on WhatsApp from one shared inbox. Eazotel's WhatsApp CRM for hotels adds lead status, templates, notes and an AI agent trained on your property.",
      keywords: ["WhatsApp CRM for hotels", "WhatsApp Business API for hotels", "hotel WhatsApp inbox", "WhatsApp AI agent hotel", "WhatsApp booking hotel"],
    },
    hero: {
      eyebrow: "WhatsApp CRM",
      title: "Turn WhatsApp chats into confirmed bookings",
      subtitle:
        "One shared WhatsApp inbox for your whole team, with each guest's status, notes and history beside the chat. An AI agent trained on your property can answer the common questions for you.",
    },
    image: { src: img("whatsapp-inbox"), alt: "Eazotel WhatsApp inbox with guest conversations, lead status and guest profile (sample data)" },
    highlights: ["Shared team inbox", "Approved message templates", "AI agent trained on your property"],
    features: [
      { icon: "message", title: "One inbox for the team", body: "Every WhatsApp conversation in one place, sorted into active, inactive and converted, with unread counts." },
      { icon: "tag", title: "Status beside the chat", body: "Mark each guest open, pending, converted or resolved, and see when they were last active." },
      { icon: "send", title: "Templates and quick replies", body: "Send Meta-approved templates to re-open a chat after 24 hours, and save quick replies for common answers." },
      { icon: "bot", title: "AI sales agent", body: "Train the AI on your rooms, rates and policies, add your own rules, and let it answer routine questions any time of day." },
      { icon: "users", title: "Guest profile and notes", body: "Opt-in status, notes and activities sit next to the conversation so anyone can pick up where a colleague left off." },
      { icon: "chart", title: "Part of your CRM", body: "WhatsApp enquiries become leads in the Eazotel CRM, so they show up in your reports with everything else." },
    ],
    steps: [
      { title: "Connect your WhatsApp number", body: "Eazotel works with the official WhatsApp Business Platform from Meta. We help you connect your number during onboarding." },
      { title: "Train your AI agent", body: "Add your property details and rules in AI Training: tone, policies, what to say and what never to say." },
      { title: "Reply as a team", body: "Your staff answer from the shared inbox while the AI handles routine questions." },
    ],
    useCases: [
      { who: "Resorts", body: "Handle the Friday-evening rush of weekend enquiries without a pile of unanswered chats." },
      { who: "Homestays & villas", body: "Owners reply from one inbox instead of a personal phone, and nothing gets lost." },
      { who: "Hotel groups", body: "Central reservations answers for several properties from one place." },
    ],
    faqs: [
      { q: "Do I need the WhatsApp Business API?", a: "Eazotel works with the official WhatsApp Business Platform from Meta, which is what a shared team inbox needs. We help you connect your number during onboarding." },
      { q: "What happens after the 24-hour window closes?", a: "WhatsApp only lets businesses send free-form messages within 24 hours of the guest's last message. After that, you send an approved template from Eazotel to re-open the chat." },
      { q: "How does the AI agent know about my hotel?", a: "You train it in the dashboard with your property details and your own rules for WhatsApp. You can review flagged replies and correct them." },
      { q: "Can several staff use the same WhatsApp number?", a: "Yes. That is the point of the shared inbox: everyone works from one number, and each chat shows its status and notes." },
    ],
    related: ["whatsapp-marketing", "hotel-crm", "hotel-chatbot", "whatsapp-calling"],
  },
  {
    slug: "hotel-chatbot",
    name: "Eazbot – AI Chatbot for Hotel Websites",
    menuName: "Eazbot website chatbot",
    category: "sales",
    status: "live",
    icon: "bot",
    tagline: "An AI chatbot that answers guests and captures leads",
    seo: {
      title: "AI Chatbot for Hotel Websites (Eazbot) | Eazotel",
      description:
        "Eazbot is an AI chatbot for hotel websites. It answers questions about rooms, rates and policies day and night, and saves every enquiry as a lead in your Eazotel CRM.",
      keywords: ["hotel chatbot", "AI chatbot for hotels", "hotel website chatbot", "chatbot for resorts", "hotel booking chatbot"],
    },
    hero: {
      eyebrow: "Eazbot",
      title: "An AI chatbot that answers guests while you sleep",
      subtitle:
        "Eazbot sits on your hotel website, answers questions about rooms, rates and policies, and saves every enquiry as a lead in your CRM, ready for your team.",
    },
    image: { src: img("eazbot"), alt: "Eazbot chatbot on a sample hotel website answering a room enquiry, with the new lead saved to the CRM" },
    highlights: ["Trained on your property", "Answers day and night", "Every chat becomes a lead"],
    features: [
      { icon: "bot", title: "Knows your property", body: "Build a knowledge base from your website and details: rooms, amenities, policies, FAQs and directions." },
      { icon: "clock", title: "Always on", body: "Guests get an answer at 2 a.m. or during your busiest check-in hour, not a contact form." },
      { icon: "users", title: "Leads, not just chats", body: "Name, phone and stay details are saved to the CRM with Eazbot as the source." },
      { icon: "workflow", title: "Your rules", body: "Set what the bot should say, what it should never promise, and when a person should take over." },
      { icon: "globe", title: "On every page", body: "Eazbot sits on every page of your Eazotel website, so help is one tap away wherever a guest lands." },
      { icon: "chart", title: "See what guests ask", body: "Conversations show which questions come up most, so you can improve your website and offers." },
    ],
    steps: [
      { title: "Generate your knowledge base", body: "Point Eazotel at your website and review what it learns about your property." },
      { title: "Turn it on", body: "Switch Eazbot on for your website and check a few test questions." },
      { title: "Follow up on leads", body: "Your team picks up Eazbot leads in the CRM and confirms the booking." },
    ],
    useCases: [
      { who: "Resorts", body: "Answer questions about packages, meals and activities without a full-time chat team." },
      { who: "Boutique hotels", body: "Give late-night visitors an answer before they go back to an online travel agency." },
      { who: "Homestays & villas", body: "Owners stop repeating the same answers about check-in times and directions." },
    ],
    faqs: [
      { q: "Will Eazbot make up answers?", a: "Eazbot answers from the knowledge base you approve and the rules you set. If it does not know something, it collects the guest's details for your team." },
      { q: "Does Eazbot work on my current website?", a: "Eazbot is built into websites made with Eazotel. If your site is hosted elsewhere, talk to us about adding it." },
      { q: "Where do the chats go?", a: "Each enquiry becomes a lead in the Eazotel CRM with Eazbot as the source, so your team can follow up by WhatsApp, phone or email." },
      { q: "Can guests chat in other languages?", a: "Talk to us about the languages your guests use; the AI can be set up for multilingual answers." },
    ],
    related: ["hotel-crm", "whatsapp-crm", "hotel-website-builder", "ai-voice-agent"],
  },
  {
    slug: "call-management",
    name: "Hotel Call Management",
    menuName: "Call management",
    category: "sales",
    status: "live",
    icon: "phone",
    tagline: "Log, record and follow up every call",
    seo: {
      title: "Hotel Call Management & Call Tracking | Eazotel",
      description:
        "Log every incoming and outgoing hotel call, play back recordings, tag the reason for the call and WhatsApp the caller in one click with Eazotel call management.",
      keywords: ["hotel call management", "hotel call tracking", "call recording for hotels", "missed call follow up hotel", "hotel phone system"],
    },
    hero: {
      eyebrow: "Call management",
      title: "No missed call goes without a follow-up",
      subtitle:
        "Every call to your property is logged with its status, duration and recording. Tag why the guest called, see what was missed and message the caller on WhatsApp in one click.",
    },
    image: { src: img("call-management"), alt: "Eazotel call management log with call status, duration, recordings and tags (sample data)" },
    highlights: ["Incoming and outgoing log", "Call recordings", "One-click WhatsApp follow-up"],
    features: [
      { icon: "phonecall", title: "Every call in one log", body: "Incoming and outgoing calls with time, direction, status and duration for the whole team." },
      { icon: "mic", title: "Recordings", body: "Play back conversations to check quotes, train staff and settle disputes." },
      { icon: "tag", title: "Tag the reason", body: "Mark calls as booking enquiries, group bookings, payment follow-ups and more." },
      { icon: "message", title: "WhatsApp the caller", body: "Send a WhatsApp message to a caller straight from the call log." },
      { icon: "chart", title: "Call analytics", body: "Total, successful and missed calls, follow-ups, talk time and average duration over 7 days or more." },
      { icon: "phone", title: "Click to call", body: "Call a lead back from the dashboard through your connected telephony account." },
    ],
    steps: [
      { title: "Connect your telephony", body: "Eazotel connects with Exotel to log calls on your business number." },
      { title: "Calls log themselves", body: "Each call appears with status, duration and a recording." },
      { title: "Follow up", body: "Tag the call, add the caller to the CRM and send a WhatsApp in one click." },
    ],
    useCases: [
      { who: "Resorts", body: "See how many weekend calls went unanswered and call them back before they book elsewhere." },
      { who: "Hotel groups", body: "Compare call handling across reservations desks." },
      { who: "Boutique hotels", body: "Check what was quoted on the phone before confirming a booking." },
    ],
    faqs: [
      { q: "Which phone systems does Eazotel work with?", a: "Eazotel integrates with Exotel for call logging, recordings and click-to-call. Talk to us if you use another provider." },
      { q: "Are calls recorded?", a: "Calls through the connected number can be recorded and played back from the call log, subject to your local rules on call recording." },
      { q: "Can I see missed calls?", a: "Yes. Missed and busy calls are marked in the log and counted in call analytics, so your team can call or WhatsApp them back." },
    ],
    related: ["hotel-crm", "whatsapp-crm", "ai-voice-agent", "whatsapp-calling"],
  },

  // ───────────────────────── Bookings & payments ─────────────────────────
  {
    slug: "hotel-booking-engine",
    name: "Hotel Booking Engine",
    menuName: "Booking engine",
    category: "bookings",
    status: "live",
    icon: "calendar",
    tagline: "Direct bookings and packages on your own website",
    seo: {
      title: "Hotel Booking Engine for Direct Bookings | Eazotel",
      description:
        "Take direct bookings on your own website with Eazotel's hotel booking engine: rooms and inventory by date, rates, stay packages and online payment in one place.",
      keywords: ["hotel booking engine", "direct booking engine", "booking engine for hotels", "resort booking engine", "online booking system for hotels"],
    },
    hero: {
      eyebrow: "Booking engine",
      title: "Direct bookings on your website, in your brand",
      subtitle:
        "Set up rooms, inventory and rates by date, sell stay packages and let guests book and pay on your own website, without an online travel agency taking a cut.",
    },
    image: { src: img("booking-engine"), alt: "Eazotel booking engine rooms and inventory calendar by room type (sample data)" },
    gallery: [
      { src: img("booking-packages"), alt: "Stay packages with photos, dates and prices in the Eazotel booking engine (sample data)", caption: "Sell stay packages with photos, dates and prices." },
    ],
    highlights: ["Inventory and rates by date", "Stay packages", "Online payment at checkout"],
    features: [
      { icon: "bed", title: "Rooms and inventory", body: "Set availability for each room type and date, with single-date edits, multi-update and bulk update." },
      { icon: "trend", title: "Rates by date", body: "Price weekends, holidays and seasons differently from one calendar." },
      { icon: "package", title: "Stay packages", body: "Create honeymoon, family or long-stay packages with photos, inclusions and start and end dates." },
      { icon: "card", title: "Pay at checkout", body: "Guests pay online through your connected payment gateway when they book." },
      { icon: "layout", title: "Matches your brand", body: "Customise the booking engine so it looks like part of your website." },
      { icon: "target", title: "Ad-ready packages", body: "Build packages for your ad campaigns so the offer in the ad is exactly what guests can book." },
    ],
    steps: [
      { title: "Set up rooms", body: "Add room types, photos and occupancy in Rooms Setup." },
      { title: "Load rates and inventory", body: "Fill the calendar, then adjust any date in a click." },
      { title: "Go live", body: "Add the booking engine to your Eazotel website or your current site and start taking bookings." },
    ],
    useCases: [
      { who: "Resorts", body: "Sell packages that bundle meals and activities, which travel agency listings rarely show well." },
      { who: "Boutique hotels", body: "Win back guests who find you on Google and would otherwise book through a travel agency." },
      { who: "Homestays & villas", body: "Take bookings and advance payments without manual bank transfers." },
    ],
    faqs: [
      { q: "What does it cost?", a: "Eazotel plans are listed on the pricing page. Bookings made on your own website carry no online travel agency commission; your payment gateway charges its usual transaction fee." },
      { q: "Can I use the booking engine on my existing website?", a: "Yes. Use it on a website built with Eazotel or add it to your current website." },
      { q: "Can I sell packages as well as rooms?", a: "Yes. Create packages with photos, descriptions, prices and validity dates, and see current and expired packages separately." },
      { q: "How do guests pay?", a: "Through the payment gateway you connect in Eazotel, such as Razorpay, Paytm or PhonePe." },
    ],
    related: ["hotel-payment-gateway", "reservation-desk", "hotel-website-builder", "google-ads-for-hotels"],
  },
  {
    slug: "hotel-payment-gateway",
    name: "Hotel Payments",
    menuName: "Payments",
    category: "bookings",
    status: "live",
    icon: "card",
    tagline: "Online payments with the gateway you choose",
    seo: {
      title: "Hotel Payment Gateway & Online Payments | Eazotel",
      description:
        "Connect Razorpay, Paytm or PhonePe to Eazotel and let guests pay online when they book. Every booking shows whether it is paid, partially paid or pending.",
      keywords: ["hotel payment gateway", "online payments for hotels", "hotel booking payments", "Razorpay for hotels", "advance payment hotel booking"],
    },
    hero: {
      eyebrow: "Payments",
      title: "Get paid when guests book, not after",
      subtitle:
        "Connect the payment gateway you already use. Guests pay by UPI, card or net banking at checkout, and every booking shows its payment status.",
    },
    image: { src: img("payments"), alt: "Sample mobile checkout for a hotel booking beside the Eazotel reservation desk with payment status" },
    highlights: ["Razorpay, Paytm or PhonePe", "UPI, cards and net banking", "Paid, partial and pending at a glance"],
    features: [
      { icon: "plug", title: "Your gateway, your account", body: "Activate Razorpay, Paytm or PhonePe from the Payment Gateway screen. Money goes to your own account." },
      { icon: "card", title: "The payment methods guests expect", body: "UPI, credit and debit cards and net banking, depending on your gateway." },
      { icon: "check", title: "Payment status on every booking", body: "See which bookings are paid, partially paid or pending on the Reservation Desk." },
      { icon: "search", title: "Find any payment", body: "Search payments and orders by ID when a guest calls about a transaction." },
      { icon: "shield", title: "Secure checkout", body: "Card and UPI details are handled by your payment gateway, not stored by your hotel." },
      { icon: "calendar", title: "Tied to the booking", body: "Payments are linked to the booking they belong to, so the front desk knows what is due on arrival." },
    ],
    steps: [
      { title: "Activate a gateway", body: "Choose Razorpay, Paytm or PhonePe and add your account details." },
      { title: "Turn on online payment", body: "The booking engine asks guests to pay at checkout." },
      { title: "Track payments", body: "See payment status on every booking and look up transactions by ID." },
    ],
    useCases: [
      { who: "Resorts", body: "Take advance payments on peak dates and cut down no-shows." },
      { who: "Homestays & villas", body: "Stop chasing bank transfers and screenshots on WhatsApp." },
      { who: "Hotel groups", body: "Each property can connect its own gateway account." },
    ],
    faqs: [
      { q: "Which payment gateways are supported?", a: "Razorpay, Paytm and PhonePe can be activated from the dashboard. Talk to us if you need another gateway for your country." },
      { q: "Does Eazotel hold my money?", a: "No. Payments go through your own gateway account, and the gateway settles them to your bank." },
      { q: "Are there extra fees?", a: "Your payment gateway charges its usual transaction fees. Eazotel plan prices are listed on the pricing page." },
    ],
    related: ["hotel-booking-engine", "reservation-desk", "whatsapp-crm"],
  },
  {
    slug: "reservation-desk",
    name: "Hotel Reservation Desk",
    menuName: "Reservation desk",
    category: "bookings",
    status: "live",
    icon: "desk",
    tagline: "Every booking, stay date and payment in one view",
    seo: {
      title: "Hotel Reservation Desk Software | Eazotel",
      description:
        "See every direct booking with guest details, stay dates, total price, payment status and check-in status. Filter by date or find one booking in seconds.",
      keywords: ["hotel reservation software", "reservation desk", "hotel booking management", "hotel reservation system", "front desk software"],
    },
    hero: {
      eyebrow: "Reservation desk",
      title: "Your bookings, ready before the guest arrives",
      subtitle:
        "The reservation desk lists every booking with the guest's details, stay dates, total price, payment status and whether they have checked in.",
    },
    image: { src: img("reservation-desk"), alt: "Eazotel reservation desk listing bookings with stay dates, totals and payment status (sample data)" },
    highlights: ["Search by date range", "Payment status per booking", "Check-in status"],
    features: [
      { icon: "calendar", title: "Filter by dates", body: "Show bookings made in a date range, or jump straight to a single booking." },
      { icon: "users", title: "Guest details", body: "Name, email and phone for each booking, ready for pre-arrival messages." },
      { icon: "card", title: "Payment status", body: "Paid, partially paid or pending, so the front desk knows what to collect." },
      { icon: "bed", title: "Check-in status", body: "See which guests have checked in and checked out." },
      { icon: "search", title: "Booking IDs", body: "Every booking has an ID that matches the guest's confirmation." },
      { icon: "layers", title: "Linked to your CRM", body: "Guests who book are already in your CRM for future offers." },
    ],
    steps: [
      { title: "Bookings flow in", body: "Direct bookings from the booking engine appear automatically." },
      { title: "Prepare arrivals", body: "Filter by date to see who is arriving and what is still due." },
      { title: "Welcome guests", body: "Greet arrivals knowing what they booked and what they have paid." },
    ],
    useCases: [
      { who: "Boutique hotels", body: "One clear list instead of a register, a spreadsheet and a WhatsApp group." },
      { who: "Resorts", body: "Plan arrivals, transfers and payments for busy weekends." },
      { who: "Homestays & villas", body: "Know exactly who is coming and what they have paid." },
    ],
    faqs: [
      { q: "Does the reservation desk include OTA bookings?", a: "The reservation desk shows bookings made through the Eazotel booking engine. Talk to us about bringing in bookings from other channels." },
      { q: "Can I search for one booking?", a: "Yes. Use single booking search with the booking ID, or filter by date range or booking status." },
    ],
    related: ["hotel-booking-engine", "hotel-payment-gateway", "guest-request-management"],
  },

  // ───────────────────────── Marketing ─────────────────────────
  {
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing for Hotels",
    menuName: "WhatsApp marketing",
    category: "marketing",
    status: "live",
    icon: "send",
    tagline: "Broadcast offers to past guests and leads",
    seo: {
      title: "WhatsApp Marketing for Hotels & Resorts | Eazotel",
      description:
        "Send WhatsApp campaigns to past guests and leads with Meta-approved templates, and see how many messages were sent, delivered and read for every campaign.",
      keywords: ["WhatsApp marketing for hotels", "WhatsApp broadcast hotel", "hotel WhatsApp campaigns", "WhatsApp marketing resorts", "bulk WhatsApp for hotels"],
    },
    hero: {
      eyebrow: "WhatsApp marketing",
      title: "Fill quiet dates with one WhatsApp campaign",
      subtitle:
        "Send offers to past guests and warm leads on the app they actually open. Use approved templates, pick your audience from the CRM and see who read your message.",
    },
    image: { src: img("whatsapp-marketing"), alt: "Eazotel WhatsApp campaign list with audience, sent, delivered and read counts (sample data)" },
    highlights: ["Audiences from your CRM", "Meta-approved templates", "Sent, delivered and read reports"],
    features: [
      { icon: "users", title: "Audiences from your CRM", body: "Pick past guests, leads or a custom list instead of copying numbers around." },
      { icon: "send", title: "Bulk campaigns", body: "Send one approved template to hundreds or thousands of guests at once." },
      { icon: "clock", title: "Schedule ahead", body: "Line up campaigns for festivals, long weekends and seasonal offers." },
      { icon: "chart", title: "Campaign reports", body: "Sent, failed, delivered and read for each campaign, with percentages." },
      { icon: "tag", title: "Template library", body: "Keep your approved templates in one place and reuse them." },
      { icon: "message", title: "Replies land in the inbox", body: "When a guest replies, the conversation continues in the shared WhatsApp inbox." },
    ],
    steps: [
      { title: "Choose a template", body: "Pick an approved WhatsApp template for your offer." },
      { title: "Choose your audience", body: "Select guests and leads from the CRM or upload a list." },
      { title: "Send and measure", body: "Send now or schedule, then watch delivery and read rates." },
    ],
    useCases: [
      { who: "Resorts", body: "Announce festive packages to everyone who stayed last year." },
      { who: "Boutique hotels", body: "Fill mid-week gaps with a short-notice offer to nearby guests." },
      { who: "Hotel groups", body: "Run one campaign across properties with the same template." },
    ],
    faqs: [
      { q: "Will my number get blocked?", a: "Campaigns go through the official WhatsApp Business Platform using approved templates, which is the right way to message guests in bulk. Only message people who have agreed to hear from you." },
      { q: "Can I see who read my campaign?", a: "Yes. Each campaign shows how many messages were sent, failed, delivered and read." },
      { q: "What does a WhatsApp campaign cost?", a: "Meta charges per message based on the template category and the guest's country, in addition to your Eazotel plan." },
    ],
    related: ["whatsapp-crm", "hotel-email-marketing", "hotel-crm"],
  },
  {
    slug: "hotel-email-marketing",
    name: "EazoMail – Email Marketing for Hotels",
    menuName: "EazoMail email marketing",
    category: "marketing",
    status: "live",
    icon: "mail",
    tagline: "Email campaigns to your guests and leads",
    seo: {
      title: "Hotel Email Marketing Software (EazoMail) | Eazotel",
      description:
        "EazoMail sends email campaigns to your hotel's guests and leads. Recipients come straight from your CRM, with reusable templates for offers and newsletters.",
      keywords: ["hotel email marketing", "email marketing for hotels", "hotel newsletter software", "resort email campaigns", "guest email marketing"],
    },
    hero: {
      eyebrow: "EazoMail",
      title: "Email offers that bring guests back",
      subtitle:
        "Everyone in your CRM with a valid email is a recipient. Design a template once, send campaigns and broadcasts, and keep guests thinking of you between stays.",
    },
    image: { src: img("email-marketing"), alt: "EazoMail recipient list with a sample winter offer email template" },
    highlights: ["Recipients from your CRM", "Campaigns and broadcasts", "Reusable templates"],
    features: [
      { icon: "users", title: "Recipients built in", body: "Leads and guests with a valid email appear as recipients automatically." },
      { icon: "send", title: "Campaigns and broadcasts", body: "Send to everyone or to a selected group." },
      { icon: "layout", title: "Templates", body: "Save templates for offers, newsletters and pre-arrival emails." },
      { icon: "search", title: "Search recipients", body: "Find anyone by name or email before you send." },
      { icon: "layers", title: "One platform", body: "No exporting lists to another email tool." },
      { icon: "mail", title: "Pairs with WhatsApp", body: "Use email for long-form offers and WhatsApp for quick nudges." },
    ],
    steps: [
      { title: "Check your recipients", body: "Your CRM contacts with email addresses are ready to go." },
      { title: "Pick or build a template", body: "Start from a saved template or create a new one." },
      { title: "Send", body: "Broadcast to your list or a selection." },
    ],
    useCases: [
      { who: "Resorts", body: "Send a seasonal newsletter with packages and events." },
      { who: "Boutique hotels", body: "Invite past guests back with a direct-booking offer." },
      { who: "Hotel groups", body: "Promote a new property to guests of your other hotels." },
    ],
    faqs: [
      { q: "Do I need a separate email marketing tool?", a: "No. EazoMail is part of the Eazotel dashboard, and its recipients come from your CRM." },
      { q: "Who receives my emails?", a: "The recipients you select from your CRM. Only email people who have agreed to hear from you." },
    ],
    related: ["whatsapp-marketing", "hotel-crm", "meta-ads-for-hotels"],
  },
  {
    slug: "meta-ads-for-hotels",
    name: "Meta Lead Ads & Insights for Hotels",
    menuName: "Meta leads & insights",
    category: "marketing",
    status: "live",
    icon: "meta",
    tagline: "Facebook and Instagram leads and page growth",
    seo: {
      title: "Meta Lead Ads & Facebook Insights for Hotels | Eazotel",
      description:
        "Send Facebook and Instagram lead form enquiries straight to your hotel CRM, and track page followers, reach, impressions and top posts in Eazotel.",
      keywords: ["Facebook lead ads for hotels", "Meta ads for hotels", "Instagram leads hotel", "Facebook page insights hotel", "hotel social media leads"],
    },
    hero: {
      eyebrow: "Meta leads & insights",
      title: "Facebook and Instagram leads, straight into your CRM",
      subtitle:
        "Meta lead form enquiries arrive in Eazotel in real time with the campaign name attached. Page insights show followers, reach, impressions and your best posts.",
    },
    image: { src: img("meta-ads"), alt: "Eazotel Meta page insights with followers, reach, impressions and engagement trend (sample data)" },
    highlights: ["Lead forms into the CRM", "Followers, reach and impressions", "Top posts"],
    features: [
      { icon: "users", title: "Leads arrive on their own", body: "Each Meta lead form submission becomes a CRM lead with its campaign name." },
      { icon: "chart", title: "Page growth", body: "Followers and new followers with growth against the previous period." },
      { icon: "trend", title: "Reach and engagement", body: "A day-by-day chart of reach and engagements." },
      { icon: "sparkles", title: "Top posts", body: "See which posts earned the most reactions, comments and reach." },
      { icon: "clock", title: "Fast follow-up", body: "Reply to a Meta lead on WhatsApp within minutes, while they still remember your ad." },
      { icon: "target", title: "Campaign attribution", body: "Know which campaign each lead came from when you review spend." },
    ],
    steps: [
      { title: "Connect Meta", body: "Link your Facebook page and ad account from Integrations." },
      { title: "Run lead ads", body: "Leads from your forms land in Meta Leads and All Leads." },
      { title: "Follow up and measure", body: "Reply fast, then check page insights to see what worked." },
    ],
    useCases: [
      { who: "Resorts", body: "Run wedding or weekend lead ads and reply while the guest is still on Instagram." },
      { who: "Boutique hotels", body: "Track whether your posts are growing your page." },
      { who: "Hotel groups", body: "See each property's Meta leads separately." },
    ],
    faqs: [
      { q: "Do I still need to download leads from Meta?", a: "No. Once Meta is connected, lead form submissions arrive in Eazotel by themselves." },
      { q: "Does Eazotel run my ads?", a: "Eazotel brings in your leads and insights. If you want experts to run your campaigns, our sister company Fielmente manages hotel ads." },
    ],
    related: ["hotel-crm", "google-ads-for-hotels", "whatsapp-crm"],
  },
  {
    slug: "google-ads-for-hotels",
    name: "Google Ads Insights for Hotels",
    menuName: "Google Ads insights",
    category: "marketing",
    status: "live",
    icon: "target",
    tagline: "Spend, clicks, conversions and ROAS by campaign",
    seo: {
      title: "Google Ads Reporting for Hotels | Eazotel",
      description:
        "See your hotel's Google Ads spend, clicks, conversions, cost per conversion and ROAS by account, campaign, ad group and ad, next to the leads they produce.",
      keywords: ["Google Ads for hotels", "hotel Google Ads reporting", "Google Ads dashboard hotel", "hotel PPC reporting", "ROAS hotel ads"],
    },
    hero: {
      eyebrow: "Google Ads insights",
      title: "Know what every booking from Google Ads costs",
      subtitle:
        "Impressions, clicks, spend, conversions, cost per conversion and ROAS for each campaign, ad group and ad, over 7, 30 or 90 days, beside the leads in your CRM.",
    },
    image: { src: img("google-ads"), alt: "Eazotel Google Ads performance with impressions, clicks, cost, conversions and ROAS (sample data)" },
    highlights: ["Account to ad drill-down", "Cost per conversion and ROAS", "7, 30 or 90 days"],
    features: [
      { icon: "layers", title: "Drill down", body: "Go from the whole account to a campaign, an ad group or a single ad." },
      { icon: "chart", title: "The numbers that matter", body: "Impressions, clicks, cost, conversions, CTR, average CPC, conversion rate and ROAS." },
      { icon: "trend", title: "Engagement trend", body: "Daily clicks and conversions on one chart." },
      { icon: "clock", title: "Period comparison", body: "See change against the previous period for each metric." },
      { icon: "users", title: "Next to your leads", body: "Google Ads leads sit in the same CRM, so cost and enquiries meet." },
      { icon: "workflow", title: "Sync on demand", body: "Pull the latest data from Google Ads whenever you need it." },
    ],
    steps: [
      { title: "Connect Google Ads", body: "Authorise your Google Ads account from Integrations." },
      { title: "Sync data", body: "Eazotel pulls your accounts, campaigns and metrics." },
      { title: "Decide where to spend", body: "Compare cost per conversion and ROAS across campaigns." },
    ],
    useCases: [
      { who: "Resorts", body: "Check whether brand and generic campaigns are paying for themselves." },
      { who: "Hotel groups", body: "Compare campaigns across properties on one screen." },
      { who: "Owners", body: "Understand ad results without logging in to Google Ads." },
    ],
    faqs: [
      { q: "Can Eazotel change my Google Ads campaigns?", a: "Eazotel reports on your campaigns. Changes are made in Google Ads, or by our sister company Fielmente if they manage your ads." },
      { q: "Which date ranges can I see?", a: "The last 7, 30 or 90 days, compared with the period before." },
    ],
    related: ["meta-ads-for-hotels", "hotel-analytics", "hotel-local-seo"],
  },
  {
    slug: "hotel-local-seo",
    name: "Local SEO & Website SEO for Hotels",
    menuName: "Local & website SEO",
    category: "marketing",
    status: "live",
    icon: "pin",
    tagline: "Track your Google Maps rank, block by block",
    seo: {
      title: "Local SEO for Hotels: Google Maps Rank Tracking | Eazotel",
      description:
        "See where your hotel ranks on Google Maps across your area with geo-grid tracking, find local keywords you are missing and check your website's SEO in Eazotel.",
      keywords: ["local SEO for hotels", "hotel SEO", "Google Maps ranking hotel", "geo grid rank tracker", "hotel SEO software"],
    },
    hero: {
      eyebrow: "Local & website SEO",
      title: "Show up when travellers search near you",
      subtitle:
        "Geo-grid tracking shows your Google Maps rank point by point across your area. Keyword intelligence tells you what people search, and which searches you are missing.",
    },
    image: { src: img("local-seo"), alt: "Eazotel local SEO geo-grid showing Google Maps rank across an area, with visibility score (sample data)" },
    highlights: ["Geo-grid Maps rank", "Keyword volume, difficulty and CPC", "Local opportunities"],
    features: [
      { icon: "pin", title: "Geo-grid rank tracking", body: "Your Maps rank on a grid around your property, at 2, 5 or 10 km radius." },
      { icon: "chart", title: "Visibility score", body: "How many of your tracked terms put you in the Map 3-pack, and your average Maps position." },
      { icon: "search", title: "Keyword intelligence", body: "Local search volume, keyword difficulty and CPC for the terms that matter to you." },
      { icon: "sparkles", title: "Local opportunities", body: "Searches with real volume where you are not yet in the 3-pack." },
      { icon: "trend", title: "Ranking trend", body: "Your average ranking over time, so you can see what your SEO work changed." },
      { icon: "globe", title: "Website SEO", body: "Check your website's SEO health from the same dashboard." },
    ],
    steps: [
      { title: "Set your location", body: "Confirm your business name, city and radius." },
      { title: "Add keywords", body: "Track the searches guests use, or accept suggested keywords." },
      { title: "Scan and improve", body: "Run a geo-grid scan, find gaps and track progress." },
    ],
    useCases: [
      { who: "Resorts", body: "See whether you appear for 'resort near me' across the towns guests drive from." },
      { who: "Boutique hotels", body: "Win the 3-pack for your neighbourhood and landmark searches." },
      { who: "Hotel groups", body: "Compare local visibility property by property." },
    ],
    faqs: [
      { q: "What is a geo-grid scan?", a: "It checks your Google Maps rank from many points around your property, so you see where you appear in the top 3 and where you drop off." },
      { q: "Where does the keyword data come from?", a: "Eazotel uses DataForSEO for local search volumes and rankings." },
      { q: "Do scans cost extra?", a: "Scans use SEO tokens from your plan; the dashboard shows how many tokens each scan needs before you run it." },
    ],
    related: ["hotel-website-builder", "google-ads-for-hotels", "hotel-analytics"],
  },

  // ───────────────────────── Website & analytics ─────────────────────────
  {
    slug: "hotel-website-builder",
    name: "Hotel Website Builder",
    menuName: "Website builder & CMS",
    category: "website",
    status: "live",
    icon: "layout",
    tagline: "A hotel website with the booking engine built in",
    seo: {
      title: "Hotel Website Builder with Booking Engine | Eazotel",
      description:
        "Launch a hotel website with Eazotel and manage rooms, offers, gallery, events, blogs and FAQs yourself. The booking engine, chatbot and tracking codes are built in.",
      keywords: ["hotel website builder", "hotel website design", "resort website builder", "hotel CMS", "website with booking engine"],
    },
    hero: {
      eyebrow: "Website builder & CMS",
      title: "A hotel website you can update yourself",
      subtitle:
        "Get a fast hotel website with the booking engine built in. Change offers, photos, events, blogs and FAQs from the dashboard, with no developer needed.",
    },
    image: { src: img("website-builder"), alt: "Sample hotel website built on Eazotel with booking bar and rooms, beside the dashboard's tracking-code settings" },
    highlights: ["Booking engine built in", "Edit content from the dashboard", "Tracking codes ready"],
    features: [
      { icon: "layout", title: "Content you control", body: "Profile and links, gallery, offers, events, blogs, FAQs and policies, all managed in the CMS." },
      { icon: "calendar", title: "Book direct", body: "The booking engine is part of the site, so visitors book without leaving." },
      { icon: "bot", title: "Eazbot ready", body: "Turn on the AI chatbot to answer visitors and capture leads." },
      { icon: "search", title: "SEO and tracking", body: "Add Google Tag Manager, Google Analytics, Search Console and Meta Pixel from settings." },
      { icon: "globe", title: "Your own domain", body: "Run the website on your hotel's domain." },
      { icon: "upload", title: "Policies done right", body: "Privacy, terms and cancellation policy pages are part of the CMS." },
    ],
    steps: [
      { title: "Share your details", body: "Add your logo, contact details, rooms and photos." },
      { title: "Launch your site", body: "Go live on your domain with the booking engine connected." },
      { title: "Keep it fresh", body: "Post offers, events and blogs from the dashboard whenever you like." },
    ],
    useCases: [
      { who: "Homestays & villas", body: "Get a proper website and booking engine without hiring an agency." },
      { who: "Boutique hotels", body: "Replace an old site that the team can't update." },
      { who: "Resorts", body: "Publish packages and events the week you plan them." },
    ],
    faqs: [
      { q: "Do I need a developer to update the website?", a: "No. Offers, gallery, events, blogs, FAQs and policies are edited from the Eazotel dashboard." },
      { q: "Can I keep my domain?", a: "Yes. The website runs on your hotel's own domain." },
      { q: "Is the booking engine included?", a: "The website is built to work with the Eazotel booking engine, so guests can book direct." },
    ],
    related: ["hotel-booking-engine", "hotel-chatbot", "hotel-local-seo", "hotel-analytics"],
  },
  {
    slug: "hotel-analytics",
    name: "Hotel Analytics Dashboard",
    menuName: "Analytics",
    category: "website",
    status: "live",
    icon: "chart",
    tagline: "Leads, conversions and website traffic on one screen",
    seo: {
      title: "Hotel Analytics Dashboard: Leads & Website | Eazotel",
      description:
        "One hotel analytics dashboard for total and converted leads, lead sources, pipeline stages, WhatsApp conversations and Google Analytics website traffic.",
      keywords: ["hotel analytics", "hotel dashboard", "hotel marketing analytics", "hotel KPI dashboard", "Google Analytics for hotels"],
    },
    hero: {
      eyebrow: "Analytics",
      title: "See what is bringing in bookings",
      subtitle:
        "Total and converted leads, conversion rate, source breakdown and pipeline stages on the home screen, with Google Analytics website traffic one click away.",
    },
    image: { src: img("analytics"), alt: "Eazotel analytics overview with total leads, converted leads, conversion rate, sources and stages (sample data)" },
    gallery: [
      { src: img("website-analytics"), alt: "Google Analytics in Eazotel with users, sessions, page views and traffic sources (sample data)", caption: "Google Analytics: users, sessions, page views and traffic sources." },
    ],
    highlights: ["Leads and conversion rate", "Source and stage breakdown", "Google Analytics built in"],
    features: [
      { icon: "users", title: "Lead totals", body: "Total leads, today's leads, converted leads and conversion rate." },
      { icon: "layers", title: "Source distribution", body: "WhatsApp, Meta, Google Ads, webform and Eazbot side by side." },
      { icon: "workflow", title: "Pipeline stages", body: "Open, follow up, hot, converted, out of budget and not interested." },
      { icon: "globe", title: "Website traffic", body: "Active users, new users, sessions, page views, events and average duration from Google Analytics." },
      { icon: "trend", title: "Traffic sources", body: "Organic search, paid search, direct and social, with top source and medium." },
      { icon: "phone", title: "Call analytics", body: "Total, successful and missed calls, with talk time and follow-ups." },
    ],
    steps: [
      { title: "Connect your sources", body: "WhatsApp, Meta, Google Ads and Google Analytics from Integrations." },
      { title: "Open the dashboard", body: "Your numbers update as leads and visits come in." },
      { title: "Act on it", body: "Shift budget and team time to the channels that convert." },
    ],
    useCases: [
      { who: "Owners", body: "A weekly look at leads and conversions without asking for a report." },
      { who: "Marketing teams", body: "Compare channels before planning next month's spend." },
      { who: "Hotel groups", body: "Switch between properties to compare results." },
    ],
    faqs: [
      { q: "Do I need Google Analytics?", a: "The leads dashboard works without it. Connect Google Analytics to add website traffic." },
      { q: "Can I see more than one property?", a: "Yes. Switch properties from the location selector in the dashboard." },
    ],
    related: ["hotel-crm", "google-ads-for-hotels", "meta-ads-for-hotels"],
  },

  // ───────────────────────── Guest experience ─────────────────────────
  {
    slug: "guest-request-management",
    name: "Guest Request Management",
    menuName: "Guest requests",
    category: "guest",
    status: "live",
    icon: "bell",
    tagline: "Housekeeping, dining and maintenance requests in one queue",
    seo: {
      title: "Guest Request Management for Hotels | Eazotel",
      description:
        "Track every guest request, from extra towels to a broken AC, by room, guest and status. Eazotel guest request management keeps housekeeping, dining and maintenance on time.",
      keywords: ["guest request management", "hotel guest requests", "housekeeping request system", "hotel service requests", "guest experience software"],
    },
    hero: {
      eyebrow: "Guest requests",
      title: "Every guest request, done and on time",
      subtitle:
        "Room-wise requests for housekeeping, in-room dining, maintenance and concierge in one queue, tracked from pending to completed.",
    },
    image: { src: img("guest-request-management"), alt: "Eazotel guest request management with requests by room and status (sample data)" },
    highlights: ["One request queue", "Pending, in progress, completed", "Room-wise detail"],
    features: [
      { icon: "bell", title: "One queue", body: "Housekeeping, dining, maintenance and concierge requests in one list." },
      { icon: "bed", title: "Room-wise detail", body: "Guest name, phone, room, requested items and special requests." },
      { icon: "clock", title: "Status tabs", body: "Pending, in progress, completed and cancelled, with the time each request came in." },
      { icon: "search", title: "Search and filter", body: "Find a guest's requests in seconds." },
      { icon: "workflow", title: "Your settings", body: "Set up request types and items in GRM Settings." },
      { icon: "sparkles", title: "Better reviews", body: "Requests closed quickly turn into good reviews instead of complaints." },
    ],
    steps: [
      { title: "Set up request types", body: "Choose the services and items guests can ask for." },
      { title: "Requests come in", body: "Each request appears with the room and guest attached." },
      { title: "Close the loop", body: "Staff move requests to in progress and completed." },
    ],
    useCases: [
      { who: "Resorts", body: "Spread-out villas and cottages, one clear request queue." },
      { who: "Boutique hotels", body: "Small teams stop relying on phone calls to the front desk." },
      { who: "Hotel groups", body: "Compare service response across properties." },
    ],
    faqs: [
      { q: "Which requests can guests make?", a: "You decide in GRM Settings: housekeeping, in-room dining, maintenance, concierge and more." },
      { q: "Can I see who requested what?", a: "Yes. Each request shows the guest, phone, room number, items, special requests and time." },
    ],
    related: ["reservation-desk", "whatsapp-crm", "hotel-booking-engine"],
  },

  // ───────────────────────── Coming soon ─────────────────────────
  {
    slug: "ai-voice-agent",
    name: "AI Voice Agent for Hotels",
    menuName: "AI voice agent",
    category: "soon",
    status: "soon",
    icon: "mic",
    tagline: "Answers phone calls and follows up on WhatsApp",
    seo: {
      title: "AI Voice Agent for Hotels (Coming Soon) | Eazotel",
      description:
        "Eazotel's AI voice agent will answer your hotel's phone calls in Hindi and English, share details from your knowledge base and send brochures on WhatsApp. Join the waitlist.",
      keywords: ["AI voice agent for hotels", "hotel AI receptionist", "AI phone answering hotel", "voice AI hotel booking", "AI call agent hotel"],
    },
    hero: {
      eyebrow: "Coming soon · AI voice agent",
      title: "An AI that answers your hotel's phone",
      subtitle:
        "The AI voice agent will pick up calls day and night, answer from your knowledge base, send the brochure on WhatsApp mid-call and save the enquiry as a lead.",
    },
    image: { src: img("ai-voice-agent"), alt: "Concept of the Eazotel AI voice agent with a live call transcript and call summary (sample data)" },
    highlights: ["Answers every call", "Hindi and English", "WhatsApp follow-up during the call"],
    features: [
      { icon: "phonecall", title: "Answers every call", body: "No more missed calls at night, on weekends or when the desk is busy." },
      { icon: "languages", title: "Speaks like your team", body: "Natural conversations in Hindi and English, with more languages planned." },
      { icon: "bot", title: "Knows your property", body: "Answers from the same knowledge base as your chatbot and WhatsApp agent." },
      { icon: "message", title: "WhatsApp follow-up", body: "Sends the brochure and room photos to the caller's WhatsApp during the call." },
      { icon: "users", title: "Lead and summary", body: "Each call ends with a summary and a lead in your CRM." },
      { icon: "workflow", title: "Hands over to people", body: "Transfers to your team when a guest needs a person." },
    ],
    steps: [
      { title: "Join the waitlist", body: "Tell us about your property and call volume." },
      { title: "Early access", body: "We set up the agent with your knowledge base and phone number." },
      { title: "Go live", body: "Review transcripts and summaries as calls come in." },
    ],
    useCases: [
      { who: "Resorts", body: "Answer weekend enquiries when the reservations team is off." },
      { who: "Hotel groups", body: "Handle overflow calls across properties." },
      { who: "Homestays & villas", body: "Owners stop answering the same questions on the phone." },
    ],
    faqs: [
      { q: "When will the AI voice agent be available?", a: "It is in development. Join the waitlist and we will contact you when early access opens." },
      { q: "Which languages will it speak?", a: "Hindi and English first, with more languages planned." },
    ],
    related: ["call-management", "hotel-chatbot", "whatsapp-crm"],
  },
  {
    slug: "whatsapp-calling",
    name: "WhatsApp Calling for Hotels",
    menuName: "WhatsApp calling",
    category: "soon",
    status: "soon",
    icon: "phonecall",
    tagline: "Take and make WhatsApp calls in the dashboard",
    seo: {
      title: "WhatsApp Calling for Hotels (Coming Soon) | Eazotel",
      description:
        "Answer and make WhatsApp voice calls from the Eazotel inbox, with the guest's chat history beside the call. Join the waitlist for early access.",
      keywords: ["WhatsApp calling for business", "WhatsApp business calls hotel", "WhatsApp voice call CRM", "hotel WhatsApp calls", "WhatsApp calling API"],
    },
    hero: {
      eyebrow: "Coming soon · WhatsApp calling",
      title: "WhatsApp calls, answered from your inbox",
      subtitle:
        "Guests already call hotels on WhatsApp. Soon your team will answer and make those calls from the Eazotel inbox, with the guest's chat beside the call.",
    },
    image: { src: img("whatsapp-calling"), alt: "Concept of an incoming WhatsApp voice call in the Eazotel inbox (sample data)" },
    highlights: ["Incoming and outgoing calls", "Calls beside the chat", "No personal phones"],
    features: [
      { icon: "phonecall", title: "Incoming calls", body: "Answer guests who call your WhatsApp business number from the dashboard." },
      { icon: "phone", title: "Outgoing calls", body: "Call a guest back on WhatsApp from their profile." },
      { icon: "message", title: "One timeline", body: "Calls and chats in the same conversation." },
      { icon: "users", title: "Team-friendly", body: "Any team member can take the call; no personal phone numbers involved." },
      { icon: "clock", title: "Call log", body: "Missed and answered WhatsApp calls are logged for follow-up." },
      { icon: "layers", title: "Part of the CRM", body: "Callers are linked to their lead and status." },
    ],
    steps: [
      { title: "Join the waitlist", body: "Tell us how your guests contact you today." },
      { title: "Early access", body: "We enable calling on your connected WhatsApp number." },
      { title: "Start answering", body: "Calls appear in the inbox beside each chat." },
    ],
    useCases: [
      { who: "Resorts", body: "International guests call on WhatsApp instead of paying for a phone call." },
      { who: "Homestays & villas", body: "Stop sharing a personal number with every guest." },
      { who: "Hotel groups", body: "Central reservations answers WhatsApp calls for all properties." },
    ],
    faqs: [
      { q: "When will WhatsApp calling be available?", a: "It is planned. Join the waitlist and we will tell you when early access opens." },
      { q: "Will it work with my current WhatsApp number?", a: "It is being built for numbers connected to Eazotel through the WhatsApp Business Platform." },
    ],
    related: ["whatsapp-crm", "call-management", "ai-voice-agent"],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const productsInCategory = (id: CategoryId) => products.filter((p) => p.category === id);

/** Short, resolvable list of related products (skips unknown slugs). */
export const relatedProducts = (p: Product) =>
  p.related.map((s) => productBySlug(s)).filter((x): x is Product => Boolean(x));
