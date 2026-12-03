import {
  Bullets,
  LegalPage,
  SupportEmail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalPage";
import { COMPANY, legalMetadata } from "@/components/legal/legal";

export const metadata = legalMetadata(
  "/refund-policy/",
  "Refund & Cancellation Policy | Eazotel",
  "How Eazotel free trials, cancellations, auto-renew, refunds and service delivery work."
);

const sections: LegalSection[] = [
  {
    id: "trial",
    title: "Free trial",
    body: (
      <p>
        New accounts can try {COMPANY.brand} free for the trial period shown on
        our <TextLink href="/pricing/">Pricing</TextLink> page. No payment is
        taken for the trial, so there is nothing to cancel or refund. When the
        trial ends, paid features stop unless you choose a plan.
      </p>
    ),
  },
  {
    id: "cancel",
    title: "Cancelling a subscription",
    body: (
      <Bullets
        items={[
          "Plans are prepaid for the billing cycle you choose (for example monthly or yearly).",
          "You can cancel at any time by turning off auto-renew in the dashboard (Settings → Subscription), or by writing to us. No further payments will be taken.",
          "After you cancel, your plan stays active until the end of the period you have paid for. It then ends and is not renewed.",
          "To stop an auto-renew payment, cancel at least 24 hours before your renewal date.",
        ]}
      />
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    body: (
      <>
        <p>
          Because the Services are available immediately after payment, payments
          for a billing period that has started are generally not refundable,
          including for unused time in that period. We will refund you in full,
          however, if:
        </p>
        <Bullets
          items={[
            "you were charged twice for the same plan or period;",
            "you were charged for a renewal after you turned off auto-renew in time;",
            "you paid but your plan was not activated, and we could not fix it within 3 business days of you telling us;",
            "the law requires a refund.",
          ]}
        />
        <p>
          Write to <SupportEmail subject="Refund request" /> within 30 days of
          the payment, with your registered email address and the payment or
          invoice number.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Upgrades and plan changes",
    body: (
      <p>
        When you change plan during a paid period, the unused value of your
        current plan is credited towards the new one. Credit is not paid out in
        cash.
      </p>
    ),
  },
  {
    id: "processing",
    title: "How refunds are paid",
    body: (
      <Bullets
        items={[
          "Approved refunds go back to the original payment method (UPI, card or net banking).",
          "We start the refund within 2 business days of approving it. Banks usually take 5 to 7 business days to show it in your account.",
          "When you set up auto-renew, your bank may take a small verification charge (for example ₹5). It is refunded automatically by the bank or payment partner.",
          "If GST was charged, the refund includes it.",
        ]}
      />
    ),
  },
  {
    id: "not-refundable",
    title: "What we cannot refund",
    body: (
      <Bullets
        items={[
          "Advertising spend paid to Google, Meta or other platforms. It is billed by them, not by Eazotel.",
          "WhatsApp conversation charges billed by Meta.",
          "Prepaid usage credits (such as AI credits) that have already been used.",
        ]}
      />
    ),
  },
  {
    id: "delivery",
    title: "Service delivery",
    body: (
      <p>
        {COMPANY.brand} is an online service; nothing is shipped. Your plan is
        activated in your dashboard as soon as your payment succeeds, usually
        within a few minutes, and a receipt and GST invoice are emailed to you.
        If your plan is not active within 24 hours of a successful payment,
        contact us.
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
        Email: <SupportEmail subject="Billing question" />
        <br />
        Phone: {COMPANY.phone}
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      path="/refund-policy/"
      intro={
        <p>
          This policy explains how trials, cancellations and refunds work for{" "}
          {COMPANY.brand} subscriptions bought from {COMPANY.legalName}. It
          forms part of our{" "}
          <TextLink href="/terms-of-service/">Terms of Service</TextLink>.
        </p>
      }
      sections={sections}
    />
  );
}
