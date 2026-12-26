import Image from "next/image";
import { SITE } from "../data/portfolio";
import ScrollFade from "./ScrollFade";
import { SocialIcon } from "./SocialIcons";

export default function Intro() {
  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="relative w-full scroll-mt-[var(--navbar-h)] overflow-hidden bg-background text-foreground md:h-svh md:min-h-[540px] md:snap-start md:snap-always md:scroll-mt-0 md:pt-[var(--navbar-h)]"
    >
      <div className="relative flex min-h-[calc(100svh-var(--navbar-h))] w-full flex-col justify-between md:grid md:h-full md:min-h-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:grid-rows-[minmax(0,1fr)] md:gap-8 md:overflow-visible md:px-[4%]">
        {/* Top/left column: display heading + bio + contact */}
        <div className="relative z-20 flex flex-col gap-6 px-6 pt-12 pb-6 md:h-full md:justify-between md:px-0 md:pt-[clamp(1.25rem,3.5svh,3.5rem)] md:pb-[clamp(2rem,7svh,4.5rem)]">
          <ScrollFade>
            <h2 className="font-display text-[clamp(3.25rem,16vw,5rem)] font-normal uppercase leading-[0.94] tracking-[-0.015em] text-foreground md:text-[clamp(3.75rem,min(10.5vw,16svh),180px)]">
              <span className="block">HELLO, I’M</span>
              <span className="block">PULKIT</span>
              <span className="block">SUJAAN</span>
            </h2>
          </ScrollFade>

          <ScrollFade delay={120}>
            <div className="flex flex-col gap-5 font-sans text-[15px] font-normal leading-relaxed text-foreground/90 md:gap-[clamp(1.25rem,4svh,3.5rem)] md:text-[clamp(15px,min(1.25vw,2.2svh),22px)] md:text-foreground">
              <p className="max-w-[48ch] text-justify">{SITE.introBio}</p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] md:gap-x-[clamp(2rem,5vw,6rem)] md:gap-y-3 md:text-[inherit]">
                <a
                  href={`mailto:${SITE.email}`}
                  className="whitespace-nowrap underline decoration-from-font [text-underline-position:from-font] transition-opacity hover:opacity-75"
                >
                  {SITE.email}
                </a>
                <a
                  href={SITE.primaryHandleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-[0.45em] whitespace-nowrap transition-opacity hover:opacity-75"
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

        {/* Bottom/right visual: red circle + grayscale portrait anchored flush to the bottom */}
        <div className="pointer-events-none relative z-10 flex h-[44svh] min-h-[280px] max-h-[420px] w-full items-end justify-end pr-2 md:absolute md:bottom-0 md:right-[3%] md:h-[94svh] md:max-h-none md:min-h-0 md:w-auto md:pr-0">
          <ScrollFade className="h-full" delay={140} offsetY={36}>
            <div className="relative flex h-full max-h-full w-auto aspect-[3104/4096] items-end justify-center">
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
                sizes="(max-width: 768px) 78vw, 45vw"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
              />
            </div>
          </ScrollFade>
        </div>
      </div>
    </section>
  );
}
