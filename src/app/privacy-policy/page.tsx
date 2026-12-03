import {
  Bullets,
  Callout,
  Ext,
  LegalPage,
  LegalTable,
  SubHeading,
  SupportEmail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalPage";
import {
  COMPANY,
  GOOGLE_PERMISSIONS_PAGE,
  GOOGLE_USER_DATA_POLICY,
  legalMetadata,
} from "@/components/legal/legal";

export const metadata = legalMetadata(
  "/privacy-policy/",
  "Privacy Policy | Eazotel",
  "How Eazotel collects, uses, stores, shares and deletes data, including data from Google (Google Ads, Google Business Profile, Google sign-in), Meta (Facebook, Instagram, WhatsApp Business) and hotel guests."
);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {COMPANY.brand} is a hotel CRM and marketing platform operated by{" "}
          <strong>{COMPANY.legalName}</strong> (&quot;{COMPANY.brand}&quot;,
          &quot;we&quot;, &quot;us&quot;, &quot;our&quot;),{" "}
          {COMPANY.addressIndia}. Hotels and hospitality businesses
          (&quot;customers&quot;) use {COMPANY.brand} to manage enquiries and
          leads, message guests on WhatsApp and email, run and report on Google
          and Meta advertising, manage their Google Business Profile, and take
          bookings.
        </p>
        <p>This policy applies to:</p>
        <Bullets
          items={[
            <>our website {COMPANY.website} and its forms;</>,
            <>
              the {COMPANY.brand} dashboard, apps and integrations used by our
              customers and their team members;
            </>,
            <>
              personal data of hotel guests and enquirers that our customers
              manage in {COMPANY.brand} (see{" "}
              <TextLink href="#guest-data">section 6</TextLink>
              ).
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <SubHeading>Information you give us</SubHeading>
        <Bullets
          items={[
            "Account details: name, email address, phone number, password, and the hotel or business you represent.",
            "Business details: property names, addresses, billing details such as GSTIN, and team members you invite.",
            "Enquiries you send through our website forms, chat or WhatsApp: name, phone, email, hotel name and your message.",
            "Support conversations and feedback.",
          ]}
        />
        <SubHeading>Information from services you connect</SubHeading>
        <Bullets
          items={[
            <>
              <strong>Google</strong>: see{" "}
              <TextLink href="#google-user-data">section 4</TextLink> for
              exactly what we access from Google Ads, Google Business Profile
              and Google sign-in.
            </>,
            "Meta (Facebook, Instagram, WhatsApp Business): Page and ad account identifiers, Page and Instagram insights, lead form submissions, WhatsApp Business phone number details, message templates, and the messages sent and received through your connected number.",
            "Email: if you connect your own mailbox to send campaigns, its sending details (stored encrypted) and copies of the emails sent from Eazotel.",
            "Calls: if you use call tracking, caller numbers, call times, durations and, where enabled, call recordings and their transcripts.",
          ]}
        />
        <SubHeading>Information collected automatically</SubHeading>
        <Bullets
          items={[
            "IP address, browser and device type, pages viewed and actions taken, collected through cookies and similar technologies (section 10).",
            "Security and audit logs of sign-ins and changes made in the dashboard.",
          ]}
        />
        <p>
          We do not intentionally collect sensitive personal data such as
          health, biometric or financial account data.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use information",
    body: (
      <Bullets
        items={[
          "To provide the services you sign up for: storing and organising leads, sending the WhatsApp messages and emails you create, showing advertising and profile reports, and making the changes you ask for.",
          "To create and secure your account and prevent fraud.",
          "To process payments, issue GST invoices and manage subscriptions.",
          "To send service messages: lead alerts, renewal reminders, security notices and replies to your requests.",
          "To provide support, fix problems and improve the reliability of the service.",
          "To send you product news about Eazotel, only where allowed by law; you can unsubscribe at any time.",
          "To comply with legal obligations and enforce our Terms of Service.",
        ]}
      />
    ),
  },
  {
    id: "google-user-data",
    title: "Google user data",
    body: (
      <>
        <p>
          {COMPANY.brand} lets you connect Google accounts with Google OAuth. We
          only request the access a feature needs, and only when you choose to
          connect it.
        </p>
        <LegalTable
          head={[
            "Google service",
            "Access we request",
            "What we access",
            "Why",
          ]}
          rows={[
            [
              "Google Ads",
              "Google Ads API (adwords)",
              "The Google Ads accounts your Google login can manage; their campaigns, ad groups, ads, keywords, budgets, performance metrics and lead form settings.",
              "To show your advertising performance in the dashboard and reports, and to make the changes you or our team make for you: pausing or resuming campaigns, changing budgets, creating campaigns, and sending lead form leads to your dashboard.",
            ],
            [
              "Google Business Profile",
              "Business Profile management",
              "Your business locations, their details, reviews and performance insights.",
              "To show profile performance, reply to reviews and update listings when you ask us to.",
            ],
            [
              "Google sign-in",
              "Basic profile (openid, email, profile)",
              "Your name, email address, profile picture and Google account ID.",
              "To create your account, let you sign in, and show which Google login is connected.",
            ],
          ]}
        />
        <SubHeading>How we store, share and delete Google user data</SubHeading>
        <Bullets
          items={[
            "Google sign-in tokens are encrypted before they are stored, and are only used by our servers to call Google on your behalf.",
            "Each Google Ads account is linked to one customer only; no other customer can see it.",
            "We do not sell Google user data, and we do not use it for advertising, ad targeting, credit decisions, or to build user profiles.",
            "We do not transfer Google user data to anyone except: as needed to provide the features above, with your consent, for security reasons, to comply with law, or as part of a merger or acquisition with notice to you.",
            "Our staff do not read Google user data unless you ask us for support, you give us permission, it is needed for security or to investigate abuse, or the law requires it.",
            "We do not use Google user data to develop, improve or train generalised artificial intelligence or machine-learning models.",
            <>
              You can disconnect a Google account at any time on the
              Integrations page of the dashboard or at{" "}
              <Ext href={GOOGLE_PERMISSIONS_PAGE}>
                myaccount.google.com/permissions
              </Ext>
              . When you disconnect in the dashboard, we revoke the token with
              Google, delete it, and remove the Google Ads data we synced for
              that login from your dashboard. You can ask for full deletion any
              time on our{" "}
              <TextLink href="/data-deletion/">Data Deletion</TextLink> page.
            </>,
          ]}
        />
        <Callout>
          <p>
            <strong>Limited Use disclosure:</strong> {COMPANY.brand}&apos;s use
            and transfer to any other app of information received from Google
            APIs will adhere to the{" "}
            <Ext href={GOOGLE_USER_DATA_POLICY}>
              Google API Services User Data Policy
            </Ext>
            , including the Limited Use requirements.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "meta-data",
    title: "Meta and WhatsApp data",
    body: (
      <Bullets
        items={[
          "We use the Meta (Facebook, Instagram) and WhatsApp Business Platform APIs only for the features you connect: receiving leads, showing Page, Instagram and ad insights, and sending and receiving WhatsApp messages from your business number.",
          "WhatsApp messages are processed to deliver them, show them in your inbox and keep your conversation history. We do not use message content for advertising and do not sell it.",
          "You can remove Eazotel from your Facebook account under Settings → Business integrations, and disconnect integrations on the Integrations page of the dashboard. See our Data Deletion page for how to delete the data.",
        ]}
      />
    ),
  },
  {
    id: "guest-data",
    title: "Hotel guest and enquiry data",
    body: (
      <>
        <p>
          When a hotel uses {COMPANY.brand}, the hotel decides which guest and
          enquiry data is collected and how it is used: it is the{" "}
          <strong>data controller (Data Fiduciary)</strong>, and {COMPANY.brand}{" "}
          processes that data on its behalf as a <strong>processor</strong>,
          only to provide our services.
        </p>
        <p>
          This data can include names, phone numbers, email addresses, booking
          and stay details, messages, call recordings and enquiries from the
          hotel&apos;s website, ads, WhatsApp and phone calls. Hotels are
          responsible for having a lawful basis and any consent needed to
          contact guests. If you are a guest, please contact the hotel first;
          you can also write to us and we will help pass your request to the
          right hotel.
        </p>
        <p>
          Every marketing email sent through {COMPANY.brand} includes an
          unsubscribe link. Unsubscribing stops further marketing emails from
          that hotel.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI features",
    body: (
      <>
        <p>
          Some features use artificial intelligence: the website and WhatsApp
          chat assistant, writing help for emails and messages, summaries and
          reports, and turning voice notes and call recordings into text. To
          provide them we send the needed text or audio to our AI service
          provider, which processes it on our behalf.
        </p>
        <p>
          Our AI provider does not use this data to train its models. AI output
          can be wrong, so customers should review it before sending.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share information with",
    body: (
      <>
        <p>
          We do not sell, rent or trade personal information. We share it only
          with service providers that help us run {COMPANY.brand}, under
          contracts that limit their use of the data, and with the platforms you
          connect:
        </p>
        <LegalTable
          head={["Purpose", "Providers"]}
          rows={[
            [
              "Hosting, databases, file storage and email delivery",
              "Amazon Web Services, MongoDB Atlas, Render",
            ],
            [
              "Platforms you connect",
              "Google, Meta (Facebook, Instagram, WhatsApp)",
            ],
            ["Payments, subscriptions and invoicing", "Razorpay, Zoho"],
            ["Call tracking and recordings", "Exotel"],
            ["AI features", "OpenAI"],
            [
              "Website analytics, advertising measurement and chat",
              "Google, Microsoft Clarity, OpenAI, Zoho SalesIQ",
            ],
          ]}
        />
        <p>
          We may also share information if the law requires it, to protect the
          rights and safety of our users or the public, or as part of a merger,
          acquisition or sale of assets, in which case we will tell you before
          your information becomes subject to a different privacy policy.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Where data is processed",
    body: (
      <p>
        We are based in India. Our service providers may process data in India
        and in other countries, including the United States and the European
        Union. Where data leaves your country, we rely on our providers&apos;
        contractual commitments and security measures to protect it.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <LegalTable
          head={["Type", "Used for", "Examples"]}
          rows={[
            [
              "Essential",
              "Keeping you signed in to the dashboard and keeping it secure",
              "Session and sign-in storage",
            ],
            [
              "Analytics",
              "Understanding how visitors use our website so we can improve it",
              "Microsoft Clarity",
            ],
            [
              "Advertising measurement",
              "Measuring the results of our own ads",
              "Google Ads tag, Google Tag Manager, OpenAI ads pixel",
            ],
            ["Chat", "The chat window on our website", "Zoho SalesIQ"],
          ]}
        />
        <p>
          You can block or delete cookies in your browser settings. Essential
          cookies are needed for the dashboard to work. You can also opt out of
          personalised Google ads at{" "}
          <Ext href="https://adssettings.google.com">
            adssettings.google.com
          </Ext>
          .
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <Bullets
        items={[
          "Account and business data: while your account is active. After an account is closed or deleted, we delete or anonymise it within 90 days.",
          "Data from a connected Google, Meta or WhatsApp account: until you disconnect it or ask us to delete it.",
          "Hotel guest and enquiry data: as long as the hotel keeps it in its account, or until the hotel or the guest asks for deletion.",
          "Invoices, payment and tax records: as long as Indian tax and company law requires (generally up to 8 years).",
          "Security logs: for a limited period, normally no more than 12 months.",
        ]}
      />
    ),
  },
  {
    id: "security",
    title: "How we protect data",
    body: (
      <Bullets
        items={[
          "All traffic to our website, dashboard and APIs is encrypted in transit with TLS (HTTPS).",
          "Data is encrypted at rest, and Google sign-in tokens and connected mailbox passwords are additionally encrypted by our application.",
          "Access to customer data is limited to staff who need it, by role, and staff actions are recorded in audit logs.",
        ]}
      />
    ),
  },
  {
    id: "rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>Depending on where you live, you can:</p>
        <Bullets
          items={[
            "ask for a copy of the personal data we hold about you;",
            "ask us to correct or update it;",
            "ask us to delete it (see our Data Deletion page);",
            "withdraw consent you gave, for example by disconnecting an integration or unsubscribing from emails;",
            "nominate someone to exercise your rights if you are unable to (India);",
            "object to or restrict some processing, and ask for your data in a portable format (EU, UK and similar laws);",
            "complain to a data protection authority, such as the Data Protection Board of India.",
          ]}
        />
        <p>
          Write to <SupportEmail subject="Privacy request" />. We will confirm
          your identity, then respond within 30 days. We do not discriminate
          against anyone for using these rights.
        </p>
      </>
    ),
  },
  {
    id: "ccpa",
    title: "California residents (CCPA)",
    body: (
      <>
        <p>Categories of personal information we collect, and examples:</p>
        <LegalTable
          head={["Category", "Collected", "Examples"]}
          rows={[
            [
              "A. Identifiers",
              "Yes",
              "Name, email, phone number, IP address, account IDs",
            ],
            [
              "B. Customer records",
              "Yes",
              "Business name, billing address, GSTIN",
            ],
            ["C. Protected characteristics", "No", "—"],
            [
              "D. Commercial information",
              "Yes",
              "Plans purchased and payment history",
            ],
            ["E. Biometric information", "No", "—"],
            [
              "F. Internet activity",
              "Yes",
              "Pages viewed and actions on our website and dashboard",
            ],
            [
              "G. Geolocation data",
              "No",
              "Only an approximate location from IP address",
            ],
            [
              "H. Audio and visual data",
              "Yes",
              "Call recordings and voice notes, where the hotel enables them",
            ],
            [
              "I. Professional information",
              "Yes",
              "Job title and the business you represent",
            ],
            ["J. Education information", "No", "—"],
            [
              "K. Inferences",
              "Yes",
              "Lead status and engagement shown to the hotel",
            ],
            ["L. Sensitive personal information", "No", "—"],
          ]}
        />
        <p>
          We do not sell or &quot;share&quot; personal information for
          cross-context behavioural advertising.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        {COMPANY.brand} is a business service and is not meant for anyone under
        18. We do not knowingly collect data from children. If you think a child
        has given us data, write to us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as our services or the law change. We will
        change the date at the top, and for important changes we will tell
        customers by email or in the dashboard before they take effect.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and Grievance Officer",
    body: (
      <>
        <p>
          For privacy questions, requests or complaints, contact our Grievance
          Officer:
          <br />
          Grievance Officer, {COMPANY.legalName}
          <br />
          {COMPANY.addressIndia}
          <br />
          Email: <SupportEmail subject="Privacy request" />
          <br />
          Phone: {COMPANY.phone}
        </p>
        <p>
          We acknowledge complaints within 48 hours and resolve them within 30
          days.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Eazotel Privacy Policy"
      path="/privacy-policy/"
      intro={
        <p>
          This policy explains what information {COMPANY.legalName} collects
          when you use the {COMPANY.brand} website, dashboard and integrations,
          including Google APIs (Google Ads, Google Business Profile, Google
          sign-in) and Meta (Facebook, Instagram, WhatsApp Business), how we
          use, share, protect and delete it, and the choices you have.
        </p>
      }
      sections={sections}
    />
  );
}
