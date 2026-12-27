import Image from "next/image";
import { SITE } from "../data/portfolio";
import ScrollFade from "./ScrollFade";
import { SocialIcon } from "./SocialIcons";

export default function Intro() {
  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="relative w-full scroll-mt-[var(--navbar-h)] overflow-hidden border-b border-foreground/10 bg-background text-foreground lg:h-svh lg:min-h-[540px] lg:snap-start lg:snap-always lg:scroll-mt-0 lg:border-b-0 lg:pt-[var(--navbar-h)]"
    >
      <div className="relative grid w-full grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-end gap-x-1 px-6 pt-10 pb-8 md:grid-cols-2 md:grid-rows-[auto_auto] md:items-center md:gap-x-8 md:gap-y-6 md:px-[4%] md:py-14 lg:h-full lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:grid-rows-[minmax(0,1fr)_auto] lg:items-stretch lg:gap-y-0 lg:overflow-visible lg:pt-[clamp(1.25rem,3.5svh,3.5rem)] lg:pb-[clamp(2rem,7svh,4.5rem)]">
        {/* Heading — mobile top-left beside portrait, md+ top-left */}
        <div className="relative z-20 col-start-1 row-start-1 pb-5 md:self-start md:pb-0">
          <ScrollFade>
            <h2 className="font-display text-[clamp(2.3rem,11.2vw,3.6rem)] font-normal uppercase leading-[1.03] tracking-[-0.015em] text-foreground md:text-[clamp(3.25rem,15vw,5rem)] md:leading-[0.98] lg:text-[clamp(3.75rem,min(10.5vw,16svh),180px)] lg:leading-[0.94]">
              <span className="block whitespace-nowrap">HELLO, I’M</span>
              <span className="block">PULKIT</span>
              <span className="block">SUJAAN</span>
            </h2>
          </ScrollFade>
        </div>

        {/* Bio + contact — mobile spans full width below divider, md+ left col below heading */}
        <div className="relative z-20 col-span-2 col-start-1 row-start-2 border-t border-foreground/15 pt-6 md:col-span-1 md:self-end md:border-t-0 md:pt-0">
          <ScrollFade delay={120}>
            <div className="flex flex-col gap-5 font-sans text-[14.5px] font-normal leading-relaxed text-foreground/90 md:text-[15px] lg:gap-[clamp(1.25rem,4svh,3.5rem)] lg:text-[clamp(15px,min(1.25vw,2.2svh),22px)] lg:text-foreground">
              <p className="max-w-none text-justify md:max-w-[48ch]">
                {SITE.introBio}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] lg:gap-x-[clamp(2rem,5vw,6rem)] lg:gap-y-3 lg:text-[inherit]">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-[40px] items-center break-all underline decoration-from-font [text-underline-position:from-font] transition-opacity hover:opacity-75 sm:break-normal sm:whitespace-nowrap lg:min-h-0"
                >
                  {SITE.email}
                </a>
                <a
                  href={SITE.primaryHandleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-[0.45em] whitespace-nowrap transition-opacity hover:opacity-75 lg:min-h-0"
                >
                  <SocialIcon
                    label="GitHub"
                    className="h-[1em] w-[1em] shrink-0"
                  />
                  <span>{SITE.primaryHandle}</span>
                </a>
              </div>
            </div>
          </ScrollFade>
        </div>

        {/* Visual — mobile top-right beside heading (flushed to divider), md+ centered horizontally & vertically in right half, lg+ absolute bottom-right */}
        <div className="pointer-events-none relative z-10 col-start-2 row-start-1 -mr-5 flex w-[calc(100%+1.25rem)] items-end justify-end self-end md:row-span-2 md:mr-0 md:w-full md:items-center md:justify-center md:self-center lg:absolute lg:bottom-0 lg:right-[3%] lg:h-[94svh] lg:w-auto lg:items-end lg:justify-end lg:self-end">
          <ScrollFade
            className="w-full lg:h-full lg:w-auto"
            delay={140}
            offsetY={36}
          >
            <div className="relative ml-auto flex w-full max-w-[270px] aspect-[3104/4096] items-end justify-center md:mx-auto md:max-w-[330px] md:-translate-x-[6%] lg:mx-0 lg:h-full lg:w-auto lg:max-w-none lg:translate-x-0">
              <Image
                src="/images/intro-ellipse.svg"
                alt=""
                width={397}
                height={397}
                unoptimized
                className="pointer-events-none absolute left-[62%] top-[46%] z-0 h-auto w-[68%] -translate-x-1/2 -translate-y-1/2 select-none"
              />
              <Image
                src="/images/intro-portrait.webp"
                alt="Pulkit Sujaan speaking into a microphone"
                width={3104}
                height={4096}
                sizes="(max-width: 768px) 58vw, (max-width: 1024px) 42vw, 45vw"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none md:[mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] lg:[mask-image:none]"
              />
            </div>
          </ScrollFade>
        </div>
      </div>
    </section>
  );
}
