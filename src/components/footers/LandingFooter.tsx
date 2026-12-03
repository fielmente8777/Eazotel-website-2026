import Link from "next/link";

import { COMPANY, LEGAL_PAGES } from "../legal/legal";

/** The ads landing page footer: the policy links ad platforms look for on pages that collect leads. */
const LandingFooter = () => {
  return (
    <footer className="max_screen_width bg-[#0A0A0C] md:py-30 py-10">
      <nav
        aria-label="Policies"
        className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4 text-sm text-white/80"
      >
        {LEGAL_PAGES.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="hover:text-white underline-offset-4 hover:underline"
          >
            {page.label}
          </Link>
        ))}
      </nav>
      <p className="mt-4 text-center text-sm text-white/60">
        © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
      </p>
    </footer>
  );
};

export default LandingFooter;
