import {
  Bullets,
  Ext,
  LegalPage,
  SupportEmail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalPage";
import {
  COMPANY,
  GOOGLE_PERMISSIONS_PAGE,
  legalMetadata,
} from "@/components/legal/legal";

export const metadata = legalMetadata(
  "/data-deletion/",
  "Data Deletion | Eazotel",
  "How to delete your data from Eazotel, disconnect Google (Google Ads, Google Business Profile) and Meta (Facebook, Instagram, WhatsApp), and how hotel guests can ask for deletion."
);

const sections: LegalSection[] = [
  {
    id: "request",
    title: "Ask us to delete your data",
    body: (
      <>
        <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-color-4">
          <li>
            Email <SupportEmail subject="Data Deletion Request" /> with the
            subject <strong>&quot;Data Deletion Request&quot;</strong>.
          </li>
          <li>
            Send it from your registered email address, and include your
            business name and what you want deleted: your whole account, or the
            data from one connected service (for example Google Ads, Google
            Business Profile, Facebook, Instagram or WhatsApp).
          </li>
          <li>
            We confirm your identity, then reply within 3 business days to
            confirm we have started.
          </li>
        </ol>
        <p>
          We complete deletion within <strong>30 days</strong> and email you
          when it is done.
        </p>
      </>
    ),
  },
  {
    id: "google",
    title:
      "Disconnect Google (Google Ads, Google Business Profile, Google sign-in)",
    body: (
      <>
        <p>
          You can stop Eazotel&apos;s access to your Google account yourself, at
          any time, in either of these ways:
        </p>
        <Bullets
          items={[
            <>
              <strong>In the Eazotel dashboard:</strong> open the Integrations
              page, find Google Ads and choose <strong>Disconnect</strong>. We
              revoke our access with Google, delete the stored sign-in, and
              remove the data we synced for that login from your dashboard.
            </>,
            <>
              <strong>In your Google account:</strong> go to{" "}
              <Ext href={GOOGLE_PERMISSIONS_PAGE}>
                myaccount.google.com/permissions
              </Ext>
              , select Eazotel and choose{" "}
              <strong>Delete all connections</strong> (or Remove access).
              Eazotel can then no longer read or change your Google data.
            </>,
          ]}
        />
        <p>
          To have every copy of your Google data deleted from our systems as
          well, send us a request as in section 1.
        </p>
      </>
    ),
  },
  {
    id: "meta",
    title: "Disconnect Facebook, Instagram and WhatsApp",
    body: (
      <Bullets
        items={[
          <>
            <strong>Facebook and Instagram:</strong> in Facebook, go to Settings
            &amp; privacy → Settings → Business integrations, select Eazotel and
            choose <strong>Remove</strong>. Then send us a request as in section
            1 to delete the data already stored.
          </>,
          <>
            <strong>WhatsApp Business:</strong> disconnect your number on the
            Integrations page of the dashboard, or ask us to do it, then send a
            request to delete your message history.
          </>,
        ]}
      />
    ),
  },
  {
    id: "what",
    title: "What we delete",
    body: (
      <Bullets
        items={[
          "Your account, profile, team members and settings.",
          "Leads, contacts, messages, call records and recordings, campaigns and reports stored for your business.",
          "Data synced from Google, Meta and WhatsApp, and the sign-in tokens used to reach them.",
          "Files you uploaded, such as images and documents.",
        ]}
      />
    ),
  },
  {
    id: "kept",
    title: "What we have to keep",
    body: (
      <p>
        We keep invoices and payment records for as long as Indian tax and
        company law requires, and limited security logs for a short period. They
        are stored securely with restricted access and deleted when the period
        ends. Copies in routine backups are removed as those backups expire.
      </p>
    ),
  },
  {
    id: "guests",
    title: "If you are a hotel guest",
    body: (
      <p>
        If a hotel that uses {COMPANY.brand} has your details, the hotel
        controls that data. Please ask the hotel to delete it. You can also
        write to <SupportEmail subject="Guest data deletion request" /> with the
        hotel&apos;s name and your phone number or email, and we will work with
        the hotel to handle your request. To stop marketing emails, use the
        unsubscribe link in any email.
      </p>
    ),
  },
];

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Data Deletion"
      path="/data-deletion/"
      intro={
        <p>
          You can ask {COMPANY.legalName} to delete your personal or business
          data at any time, and you can disconnect Google, Meta and WhatsApp
          yourself. This page explains how. More detail is in our{" "}
          <TextLink href="/privacy-policy/">Privacy Policy</TextLink>.
        </p>
      }
      sections={sections}
    />
  );
}
