import Script from "next/script";

/**
 * Eazbot, Eazotel's own lead chatbot, on every page (replaces Zoho SalesIQ, Dec 2026), the
 * same way fielmente.com loads it. Chats and leads land in the Fielmente account, Eazotel location, where this
 * site's forms already send theirs (contact.ts formDomain). The bot's name, greeting and
 * questions are edited on that account's dashboard, not here.
 * The widget sits at the bottom right, so keep other floating buttons off that corner.
 */
export default function Eazbot() {
  return (
    <>
      <Script id="eazbot-config" strategy="afterInteractive">
        {`
          window.eazbotConfig = {
            ndid: "09166f89-8fb1-4a65-b016-7ebbd3418701",
            hid: "92079438",
          };
        `}
      </Script>
      <Script src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js" strategy="afterInteractive" />
    </>
  );
}
