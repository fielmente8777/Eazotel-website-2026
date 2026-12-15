"use client";
import { useEffect, useRef, useState } from "react";

interface TestimonialsDataTypes {
  title: string;
  description: string;
}

/**
 * Endless scrolling column (or row) of testimonial cards.
 * Large screens (lg+): the cards move up, or down when `dir` is set.
 * Smaller screens: the cards move sideways in a row.
 * Pure CSS (see .testimonial-track in globals.css): smooth, no JS, cards keep their full text
 * and natural height. The list is drawn twice so the loop has no jump; hovering pauses it.
 */
const AutoSliderTestimonial: React.FC<{
  testimonials: TestimonialsDataTypes[];
  dir?: boolean;
  /** Seconds each card takes to pass; the loop length grows with the number of cards. */
  secondsPerCard?: number;
}> = ({ testimonials, dir = false, secondsPerCard = 7 }) => {
  const duration = `${Math.max(testimonials.length, 1) * secondsPerCard}s`;

  return (
    <div className="testimonial-marquee relative w-full overflow-hidden lg:h-full">
      <div
        className="testimonial-track flex w-max flex-row items-start lg:absolute lg:inset-x-0 lg:top-0 lg:w-full lg:flex-col"
        data-reverse={dir ? "true" : undefined}
        style={{ "--testimonial-duration": duration } as React.CSSProperties}
      >
        {[0, 1].map((copy) =>
          testimonials.map((card, index) => (
            <div
              key={`${copy}-${index}`}
              aria-hidden={copy === 1 ? true : undefined}
              className="w-[82vw] max-w-[340px] shrink-0 pr-4 sm:w-[340px] md:w-[380px] md:max-w-none lg:w-full lg:pr-0 lg:pb-4"
            >
              <FloteCard {...card} isCopy={copy === 1} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AutoSliderTestimonial;

/**
 * One testimonial card (glass look).
 * Phones/tablets: the text is cut to 5 lines with a Read more / Read less button (only when it is
 * longer than that); an open card pauses the scrolling row (see .testimonial-marquee in globals.css).
 * Large screens (lg+): always the full text, no button.
 */
export const FloteCard = ({
  title,
  description,
  isCopy = false,
}: {
  title: string;
  description: string;
  /** true for the second, looping copy of the list: its button is skipped by keyboard and screen readers */
  isCopy?: boolean;
}) => {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);

  // show the button only when the 5-line cut actually hides text (re-checked when the screen size changes)
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => {
      if (!expanded) setIsLong(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    // glass card: see-through gradient + blur of the photo behind, light top edge, soft drop shadow
    <div
      data-expanded={expanded ? "true" : undefined}
      className="w-full h-full flex flex-col gap-3 md:gap-4 p-5 md:p-6 rounded-2xl text-white bg-linear-to-br from-white/[0.14] via-white/[0.06] to-white/[0.02] backdrop-blur-xl backdrop-saturate-150 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_0_24px_rgba(255,255,255,0.04),0_8px_32px_rgba(0,0,0,0.35)]"
    >
      <span>
        <QuotesIcon />
      </span>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Foo key={index} />
        ))}
      </div>
      <div className="flex flex-col items-start gap-1.5">
        <p
          ref={textRef}
          className={`text-[15px] leading-relaxed md:text-base xl:text-[17px] whitespace-pre-line ${
            expanded ? "" : "max-lg:line-clamp-5"
          }`}
        >
          {description.trim()}
        </p>
        {(isLong || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            tabIndex={isCopy ? -1 : undefined}
            className="lg:hidden text-sm font-semibold text-[#5B8DF6] hover:text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        )}
      </div>
      <div className="w-full h-[0.1px] bg-white/50 mt-auto"></div>
      <h3 className="text-lg md:text-xl font-bold">{title}</h3>
    </div>
  );
};

export const Foo = () => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.0004 15.6845L8.63687 18.25C8.49203 18.3615 8.33853 18.4131 8.17637 18.4047C8.0142 18.3964 7.86903 18.3499 7.74087 18.2652C7.6127 18.1807 7.51395 18.0625 7.44462 17.9105C7.37545 17.7587 7.37287 17.5949 7.43687 17.4192L8.72737 13.2077L5.47737 10.8827C5.3222 10.7814 5.22445 10.6497 5.18412 10.4875C5.14378 10.3253 5.15053 10.1718 5.20437 10.027C5.2582 9.88216 5.34762 9.75807 5.47262 9.65474C5.59762 9.55157 5.74795 9.49999 5.92362 9.49999H9.96587L11.2811 5.16149C11.3453 4.98599 11.4425 4.85016 11.5726 4.75399C11.7026 4.65782 11.8452 4.60974 12.0004 4.60974C12.1555 4.60974 12.2981 4.65782 12.4281 4.75399C12.5583 4.85016 12.6554 4.98599 12.7196 5.16149L14.0349 9.49999H18.0771C18.2528 9.49999 18.4031 9.55157 18.5281 9.65474C18.6531 9.75807 18.7425 9.88216 18.7964 10.027C18.8502 10.1718 18.857 10.3253 18.8166 10.4875C18.7763 10.6497 18.6785 10.7814 18.5234 10.8827L15.2734 13.2077L16.5639 17.4192C16.6279 17.5949 16.6253 17.7587 16.5561 17.9105C16.4868 18.0625 16.388 18.1807 16.2599 18.2652C16.1317 18.3499 15.9865 18.3964 15.8244 18.4047C15.6622 18.4131 15.5087 18.3615 15.3639 18.25L12.0004 15.6845Z"
      fill="#FFBE19"
    />
  </svg>
);

export const QuotesIcon = () => (
  <svg
    width={30}
    height={30}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.9168 2.29007V7.29612C12.9168 7.97505 12.3664 8.52515 11.6875 8.52515C9.26518 8.52515 7.94754 11.0096 7.76491 15.9131H11.6875C12.3664 15.9131 12.9168 16.4638 12.9168 17.1424V27.7124C12.9168 28.391 12.3664 28.9412 11.6875 28.9412H1.22904C0.549848 28.9412 0 28.3906 0 27.7124V17.1424C0 14.7918 0.236681 12.6347 0.703252 10.7303C1.18177 8.77765 1.91631 7.07035 2.8858 5.65568C3.8834 4.20182 5.13126 3.06096 6.595 2.26618C8.06863 1.46659 9.78228 1.06104 11.6879 1.06104C12.3664 1.06104 12.9168 1.61114 12.9168 2.29007ZM28.7706 8.52524C29.4492 8.52524 30 7.97462 30 7.2962V2.29016C30 1.61123 29.4493 1.06112 28.7706 1.06112C26.8657 1.06112 25.1518 1.46676 23.6787 2.26627C22.2147 3.06105 20.9662 4.20191 19.9684 5.65577C18.9992 7.07044 18.2647 8.77782 17.7861 10.7309C17.3198 12.6359 17.0831 14.793 17.0831 17.1425V27.7125C17.0831 28.3911 17.6337 28.9413 18.3124 28.9413H28.7705C29.4491 28.9413 29.9994 28.3907 29.9994 27.7125V17.1424C29.9994 16.4638 29.4492 15.9131 28.7705 15.9131H24.9039C25.0838 11.0097 26.3822 8.52524 28.7706 8.52524Z"
      fill="#0D54EB"
    />
  </svg>
)
