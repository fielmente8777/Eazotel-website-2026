"use client";

import Link from "next/link";
import { Container } from "../sectionComponants";
import Image from "next/image";
import { websiteFooterData } from "./footerData";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    oaiq?: (
      command: string,
      event: string,
      data?: Record<string, unknown>
    ) => void;
  }
}

const WebSiteFooter = () => {
  const currentYear = new Date().getFullYear();
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    const cleanId = sectionId.replace("#", "");

    if (window.location.pathname !== "/") {
      sessionStorage.setItem("scrollTarget", cleanId);
      router.push("/");
    } else {
      const el = document.querySelector(`#${cleanId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }

    // always close mobile nav
  };
  return (
    <footer className="max_screen_width bg-[#0A0A0C] md:py-10 max-md:pt-10 max-md:pb-10">
      <Container className="relative after:absolute md:after:inset-0 max-md:after:top-6 max-md:after:left-4 max-md:after:w-[90%] after:bg-[url('/map.png')] after:bg-contain after:bg-no-repeat after:opacity-8 md:after:bg-center after:w-full after:h-full after:z-[-1]">
        <div className="grid lg:grid-cols-[1.2fr_2fr] md:grid-cols-[1.1fr_2fr] gap-8 md:gap-14">
          <div className="flex flex-col gap-6 max-w-xs w-full">
            <Link
              href="/"
              className="relative w-full max-w-[179px]  aspect-[4/.8]"
            >
              <Image
                src={websiteFooterData.logoSrc}
                alt="fielment logo"
                fill
                className="object-cover"
                priority
                loading="eager"
                sizes="179px"
              />
            </Link>
            <p className="text-white text-lg">
              {websiteFooterData.description}
            </p>
          </div>
          <div className="grid md:grid-cols-3 grid-cols-2 gap-4">
            {websiteFooterData.listOfLinks.map((item, index) => (
              <div className="flex flex-col md:gap-6 gap-4" key={index}>
                <h3 className="text-white text-lg font-medium">{item.title}</h3>
                <ul className="flex flex-col md:gap-5 gap-4">
                  {item.links.map((link, index) => (
                    <li key={index}>
                      {link.label === "Our Services" ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (window.oaiq) {
                              window.oaiq("measure", "page_viewed", {
                                type: "contents",
                              });
                            }

                            window.location.href = "https://www.fielmente.com";
                          }}
                          className="text-[#FFFFFFB2] hover:text-secondary transition-all duration-300 ease-in-out cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : link.href.startsWith("#") ? (
                        <button
                          onClick={() => scrollToSection(link.href)}
                          className="text-[#FFFFFFB2] hover:text-secondary transition-all duration-300 ease-in-out cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[#FFFFFFB2] hover:text-secondary transition-all duration-300 ease-in-out cursor-pointer"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-[#484848] mt-8 mb-6"></div>
        <p className="text-white text-center ">
          © {currentYear} Eazotel Technologies Private Limited. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default WebSiteFooter;
