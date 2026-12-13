import { getImageProps } from "next/image";
import { mobileMockups } from "@/data/mockupMobile";

/** Product mockup: full 16:10 scene on tablets and up, a readable portrait crop on phones. */
export default function Mockup({
  src,
  alt,
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  const common = { alt, ...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {}) };
  const { props: desktop } = getImageProps({ ...common, src, width: 2400, height: 1500, sizes: "(min-width: 1280px) 1152px, 100vw" });
  const m = mobileMockups[src];
  if (!m) {
    // alt comes from getImageProps; <img> inside <picture> is the art-direction pattern from the Next.js docs.
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...desktop} className={`h-auto w-full ${className}`} />;
  }
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ ...common, src: m.src, width: m.width, height: m.height, sizes: "100vw" });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileSet} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...desktop} className={`h-auto w-full ${className}`} />
    </picture>
  );
}
