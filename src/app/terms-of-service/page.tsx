import {
  Bullets,
  TextLink,
  LegalPage,
  SupportEmail,
  type LegalSection,
} from "@/components/legal/LegalPage";
import { COMPANY, legalMetadata } from "@/components/legal/legal";

export const metadata = legalMetadata(
  "/terms-of-service/",
  "Terms of Service | Eazotel",
  "The terms that govern use of the Eazotel platform, subscriptions, and its Google, Meta and WhatsApp integrations."
);

const policyLink = (href: string, label: string) => (
  <TextLink href={href}>{label}</TextLink>
);

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <>
        <p>
          These Terms of Service (&quot;Terms&quot;) are an agreement between
          you and <strong>{COMPANY.legalName}</strong> (&quot;{COMPANY.brand}
          &quot;, &quot;we&quot;, &quot;us&quot;) for the {COMPANY.brand}{" "}
          website, dashboard, apps and integrations (the &quot;Services&quot;).
        </p>
        <p>
          By creating an account, starting a trial or using the Services, you
          agree to these Terms, our{" "}
          {policyLink("/privacy-policy/", "Privacy Policy")} and our{" "}
          {policyLink("/refund-policy/", "Refund & Cancellation Policy")}. If
          you accept for a business, you confirm you are authorised to bind it,
          and &quot;you&quot; means that business.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "The Services",
    body: (
      <p>
        {COMPANY.brand} is a CRM and marketing platform for hotels and
        hospitality businesses. Depending on your plan, it includes lead
        management, WhatsApp Business messaging, email campaigns, management and
        reporting of Google Ads, Meta ads and Google Business Profile, AI
        assistants, call tracking, reports and booking tools. We may improve,
        change or retire features over time; we will not materially reduce the
        core features of a paid plan during a period you have already paid for.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility and accounts",
    body: (
      <Bullets
        items={[
          "The Services are for businesses. You must be at least 18 years old and able to enter a binding contract.",
          "Give accurate account and billing details and keep them up to date.",
          "Keep your sign-in details confidential. You are responsible for everything done under your account, including by team members you invite.",
          "Tell us at once if you suspect unauthorised use of your account.",
        ]}
      />
    ),
  },
  {
    id: "billing",
    title: "Trials, subscriptions and payment",
    body: (
      <Bullets
        items={[
          "New accounts may get a free trial. At the end of the trial, paid features stop unless you choose a plan.",
          <>
            Plans are billed in advance for the cycle you choose (for example
            monthly or yearly). Prices are shown on our{" "}
            {policyLink("/pricing/", "Pricing")} page and are exclusive of GST
            and other taxes, which are added to your invoice.
          </>,
          "Payments are processed securely by our payment partner. We do not store your full card details.",
          "If you turn on auto-renew, you authorise us to charge your chosen payment method at the start of each new cycle until you turn auto-renew off. You can turn it off at any time in the dashboard.",
          "If a payment is not made, paid features may be paused until you renew. Data you already have stays in your account for the retention period in our Privacy Policy.",
          "We may change prices for future billing cycles. We will tell you before a price change applies to your next renewal.",
          <>
            Refunds and cancellations are covered by our{" "}
            {policyLink("/refund-policy/", "Refund & Cancellation Policy")}.
          </>,
        ]}
      />
    ),
  },
  {
    id: "your-data",
    title: "Your data and your guests' data",
    body: (
      <>
        <p>
          You own the data you and your guests put into the Services
          (&quot;Customer Data&quot;). You give us permission to host, process
          and display it only to provide, secure and support the Services, as
          described in our {policyLink("/privacy-policy/", "Privacy Policy")}.
        </p>
        <p>
          For your guests&apos; personal data, you are the data controller (Data
          Fiduciary) and we act as your processor. You are responsible for
          having the notices and consent the law requires to collect that data
          and to contact guests by WhatsApp, email, SMS or phone, and for
          honouring opt-outs.
        </p>
        <p>
          You can export your data while your account is active. After your
          account ends, we delete Customer Data as described in our Privacy
          Policy and on our {policyLink("/data-deletion/", "Data Deletion")}{" "}
          page.
        </p>
      </>
    ),
  },
  {
    id: "integrations",
    title: "Google, Meta, WhatsApp and other integrations",
    body: (
      <>
        <p>
          When you connect a third-party account (such as Google Ads, Google
          Business Profile, Facebook, Instagram or WhatsApp Business), you
          authorise {COMPANY.brand} to access and act on that account on your
          behalf, for the features you use and the changes you or our team make
          at your request. You can disconnect at any time.
        </p>
        <Bullets
          items={[
            "Your use of those platforms is also governed by their own terms and policies, including Google Ads policies, Meta's Platform Terms and the WhatsApp Business and Commerce Policies. You must follow them.",
            "Advertising spend is billed by the advertising platform to your ad account and is not part of your Eazotel subscription, unless we agree otherwise in writing.",
            "Platforms can change, limit or suspend their services or your account. We are not responsible for their actions, but we will help where we can.",
          ]}
        />
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You must not use the Services to:</p>
        <Bullets
          items={[
            "send spam or messages to people who have not agreed to receive them, or ignore opt-out requests;",
            "send unlawful, misleading, abusive or infringing content;",
            "collect data you are not allowed to collect, or impersonate anyone;",
            "break, overload, probe or bypass the security of the Services, or scrape them;",
            "copy, resell, reverse engineer or build a competing product from the Services;",
            "break any law or the policies of the platforms you connect.",
          ]}
        />
        <p>
          We may suspend sending or access if we reasonably believe the Services
          are being misused or a platform requires it, and we will tell you why
          where we can.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI features",
    body: (
      <p>
        AI features (such as the chat assistant, writing help and transcripts)
        can make mistakes. Review AI output before you send or rely on it. You
        are responsible for the messages sent from your account.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        {COMPANY.brand}, its software, designs, logos and content belong to us
        or our licensors. While your subscription is active, we give you a
        limited, non-exclusive, non-transferable right to use the Services for
        your business. If you send us feedback, we may use it without any
        obligation to you.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and support",
    body: (
      <p>
        We work to keep the Services available and secure, but we do not promise
        they will be uninterrupted or error-free. Planned maintenance, platform
        outages and events outside our control can affect them. Support is
        available at <SupportEmail />.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and limitation of liability",
    body: (
      <>
        <p>
          Except as stated in these Terms, the Services are provided &quot;as
          is&quot;. We do not guarantee any particular number of leads, bookings
          or advertising results.
        </p>
        <p>
          To the extent the law allows, we are not liable for indirect,
          incidental, special or consequential losses, or loss of profits,
          revenue, data or goodwill. Our total liability for any claim relating
          to the Services is limited to the fees you paid us in the 12 months
          before the event that caused the claim.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: (
      <p>
        You will indemnify {COMPANY.brand} against claims, losses and expenses
        that arise from your Customer Data, the messages and ads you send, or
        your breach of these Terms, the law or a platform&apos;s policies.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        You can stop using the Services and cancel at any time, as set out in
        our Refund & Cancellation Policy. We may suspend or end your access if
        you seriously breach these Terms, do not pay, or if the law or a
        platform requires it. Sections that by their nature should continue
        (such as payment, data, liability and governing law) survive
        termination.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    body: (
      <p>
        We may update these Terms. We will change the date at the top and, for
        important changes, tell you by email or in the dashboard before they
        take effect. Continuing to use the Services after that means you accept
        the updated Terms.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <p>
        These Terms are governed by the laws of India. We will first try to
        settle any dispute informally; if that fails, the courts of Gurugram,
        Haryana, India have exclusive jurisdiction.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        {COMPANY.legalName}
        <br />
        {COMPANY.addressIndia}
        <br />
        Email: <SupportEmail />
        <br />
        Phone: {COMPANY.phone}
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Eazotel Terms of Service"
      path="/terms-of-service/"
      intro={
        <p>
          Please read these Terms carefully. They explain your rights and
          responsibilities when you use {COMPANY.brand}, including subscriptions
          and the Google, Meta and WhatsApp integrations.
        </p>
      }
      sections={sections}
    />
  );
}
