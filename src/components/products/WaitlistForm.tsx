"use client";

import { useEffect } from "react";
import useConsultationForm from "@/hooks/useConsultationForm";
import { countries } from "@/utils/countryCode";
import SpamProtection from "@/components/forms/SpamProtection";

/** Waitlist for products that are not live yet. Sends a normal lead tagged with the product name. */
export default function WaitlistForm({ productName }: { productName: string }) {
  const {
    formData,
    isSubmitting,
    handleSubmit,
    handleChange,
    errors,
    setFieldValue,
    honeypot,
    setHoneypot,
    setTurnstileToken,
    turnstileResetKey,
  } = useConsultationForm({ includeMessage: true });

  useEffect(() => {
    setFieldValue("message", `Waitlist: ${productName}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productName]);

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-white outline-none placeholder:text-white/40 focus:border-blue-400/60";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div>
        <label htmlFor="wl-name" className="mb-1.5 block text-sm font-medium text-white/80">Your name</label>
        <input id="wl-name" name="name" value={formData.name} onChange={handleChange} placeholder="Full name" className={input} />
        {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="wl-email" className="mb-1.5 block text-sm font-medium text-white/80">Work email</label>
        <input id="wl-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@yourhotel.com" className={input} />
        {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="wl-phone" className="mb-1.5 block text-sm font-medium text-white/80">Phone / WhatsApp</label>
        <div className="flex gap-2">
          <select
            aria-label="Country code"
            value={formData.countryCode}
            onChange={(e) => setFieldValue("countryCode", e.target.value)}
            className="rounded-xl border border-white/10 bg-[#0b1324] px-3 text-white outline-none"
          >
            {countries.map((c, i) => (
              <option key={i} value={c.code}>{c.code}</option>
            ))}
          </select>
          <input id="wl-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" className={input} />
        </div>
        {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
      </div>
      <SpamProtection honeypot={honeypot} onHoneypotChange={setHoneypot} onToken={setTurnstileToken} resetKey={turnstileResetKey} />
      {errors.verification && <p className="text-sm text-red-400">{errors.verification}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Joining…" : "Join the waitlist"}
      </button>
      <p className="text-xs text-white/50">We will only contact you about early access to {productName}.</p>
    </form>
  );
}
