import Image from "next/image";
import { SITE, SOCIAL_LINKS } from "../data/portfolio";
import { SocialIcon } from "./SocialIcons";

const TITLE_LETTERS = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="w-full bg-background pt-[var(--navbar-h)] lg:h-svh lg:min-h-[540px] lg:snap-start lg:snap-always"
    >
      <div className="relative h-[calc(100svh-var(--navbar-h))] min-h-[320px] w-full overflow-hidden bg-background text-foreground [container-type:size] lg:h-full lg:min-h-0">
        {/* Background image layer — full-bleed without aspect distortion */}
        <div
          className="animate-fade-in pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
          style={{ animationDelay: "0ms" }}
        >
          <Image
            src="/images/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle top/bottom contrast fades on mobile & tablet */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-transparent to-background/80 lg:hidden" />
        </div>

        {/* Giant edge-to-edge PORTFOLIO headline — Droid on mobile & tablet behind portrait head, Anton on lg+ */}
        <h1
          aria-label="PORTFOLIO"
          className="animate-fade-in font-hero-mobile pointer-events-none absolute inset-x-0 bottom-[58%] z-10 flex w-full select-none items-center justify-between px-[2%] font-display text-[min(44cqw,36cqh)] font-normal leading-none text-accent sm:bottom-[58%] sm:px-[3%] sm:text-[min(40cqw,29cqh)] md:bottom-[59%] md:text-[min(40cqw,30cqh)] lg:bottom-auto lg:top-[37.5%] lg:-translate-y-1/2 lg:px-[0.6%] lg:text-[min(25.2cqw,56cqh)]"
          style={{ animationDelay: "120ms" }}
        >
          {TITLE_LETTERS.map((letter, index) => (
            <span
              key={index}
              className="origin-bottom scale-y-[1.6] text-center sm:scale-y-[1.2] md:flex-1 md:scale-y-[1.2] lg:scale-y-100"
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* Portrait image — sized down on mobile, balanced on tablet, full on lg+ */}
        <Image
          src="/images/hero-portrait.webp"
          alt="Pulkit Sujaan portrait"
          width={1752}
          height={2336}
          priority
          sizes="(max-width: 768px) 80vw, (max-width: 1024px) 85vw, 55vw"
          className="animate-fade-in pointer-events-none absolute bottom-0 left-1/2 z-20 h-[92%] w-auto max-w-none -translate-x-1/2 select-none sm:h-[90%] md:h-[92%] lg:left-[50.8%] lg:h-[126%]"
          style={{ animationDelay: "220ms" }}
        />

        {/* Mobile/tablet bottom gradient scrim for sharp metadata contrast over jacket */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[34%] bg-gradient-to-t from-background via-background/80 to-transparent lg:hidden"
        />

        {/* Bottom metadata row — stacked & readable on mobile/tablet, split edge-to-edge on desktop */}
        <div
          className="animate-fade-in absolute inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-center gap-2.5 px-6 text-center font-pixel text-[13px] font-normal leading-snug tracking-[0.02em] text-foreground/90 sm:bottom-6 sm:gap-3 lg:bottom-[9%] lg:flex-row lg:items-end lg:justify-between lg:px-[4%] lg:text-left lg:text-[clamp(9px,1.08cqw,19px)] lg:text-foreground/75"
          style={{ animationDelay: "320ms" }}
        >
          <div className="flex flex-col items-center gap-1.5 sm:gap-2.5 lg:max-w-[33cqw] lg:items-start lg:gap-[clamp(0.5rem,2.6cqh,2rem)]">
            <p>{SITE.shortBio}</p>
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 lg:justify-start lg:gap-[clamp(0.45rem,1.4cqw,1.5rem)]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center text-foreground/85 transition-colors hover:text-accent lg:h-auto lg:w-auto lg:p-0 lg:text-foreground/70"
                >
                  <SocialIcon
                    label={social.label}
                    className="h-5 w-5 lg:h-[clamp(11px,1.2cqw,19px)] lg:w-[clamp(11px,1.2cqw,19px)]"
                  />
                </a>
              ))}
            </div>
          </div>

          <p className="whitespace-nowrap text-[12px] text-foreground/70 lg:text-[inherit] lg:text-foreground/75">
            {SITE.location}
          </p>
        </div>
      </div>
    </section>
  );
}
