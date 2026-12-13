import Link from "next/link";

export default function SuiteBand() {
  return (
    <section className="max_width pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-[#020208] px-8 py-12 text-white md:px-14 md:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(600px 300px at 0% 0%, rgba(13,84,235,.45), transparent 70%), radial-gradient(600px 300px at 100% 100%, rgba(253,92,1,.3), transparent 70%)" }}
        />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Every Eazotel app works together</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
              One login, one guest record and one dashboard: from the first ad click to the guest&apos;s next stay.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/suite/" className="rounded-xl bg-white px-6 py-3.5 font-semibold text-primary transition hover:bg-white/90">
              Explore the suite
            </Link>
            <Link href="/pricing/" className="rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
              See pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
