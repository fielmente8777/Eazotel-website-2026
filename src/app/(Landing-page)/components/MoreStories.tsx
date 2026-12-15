import Image from "next/image";
import { CtaBtn } from "@/components/buttons/CtaBtn";
import { Container, Section } from "@/components/sectionComponants";
import AutoSliderTestimonial from "./slider/AutoSliderTestimonial";
import { SectionHeading } from "@/components/typography";
import { JSX } from "react";

interface MoreStoriesPropsType {
  titleIcon: JSX.Element;
  title: string;
  subTitle: string;
  description: string;
  testimonials: {
    title: string;
    description: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

const MoreStories: React.FC<MoreStoriesPropsType> = ({
  titleIcon,
  title,
  subTitle,
  description,
  testimonials,
  cta,
}) => {
  // second column starts halfway through the list, so the two columns never show the same card side by side
  const half = Math.ceil(testimonials.length / 2);
  const shifted = [...testimonials.slice(half), ...testimonials.slice(0, half)];

  return (
    <Section
      defaultPadding={false}
      className="bg-background-black-1 relative w-full overflow-hidden lg:aspect-4/3.5 xl:aspect-4/3 lg:max-h-[880px] 2xl:max-h-[920px]"
    >
      <Image
        src="/Testimonials.png"
        alt="testimonial"
        fill
        className="object-cover"
      />
      <div className="relative lg:absolute lg:inset-0 w-full lg:h-full flex items-center justify-center z-10 bg-black/50">
        <Container className="lg:h-full my-auto max-lg:py-14 lg:py-10">
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 items-center h-full">
            <div className="flex flex-col gap-4 my-auto">
              <SectionHeading
                title={title}
                subTitle={subTitle}
                setIcon={titleIcon}
                titleColor="white"
                subTitleColor="white"
                level={1}
                wrapperClassName="gap-3 "
                subTitleClassName="text-3xl! sm:text-4xl! md:text-5xl!"
                titleWrapperClassName="rounded-full w-fit px-4 py-2  bg-[#FFFFFF29] backdrop-blur-md shadow-inner shadow-white/15 border-[0.1px] border-white/40"
              />

              <p
                className="text-white text-base md:text-lg"
                dangerouslySetInnerHTML={{ __html: description }}
              ></p>

              <CtaBtn
                type="link"
                label={cta.label}
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                icon="arrow2"
                iconClass="text-color-4"
                className="w-fit rounded-lg bg-white max-lg:hidden text-color-4 font-medium"
              />
            </div>
            <div className="overflow-hidden lg:h-full grid lg:gap-4 gap-4 lg:grid-cols-2 grid-cols-1 w-full">
              <AutoSliderTestimonial testimonials={testimonials} />
              {/* phones/tablets: one sideways row is enough; the second column shows from lg up */}
              <div className="max-lg:hidden lg:h-full">
                <AutoSliderTestimonial testimonials={shifted} dir={true} />
              </div>
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
};

export default MoreStories;
