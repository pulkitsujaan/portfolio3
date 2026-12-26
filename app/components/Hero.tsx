import Image from "next/image";
import { SITE, SOCIAL_LINKS } from "../data/portfolio";
import { SocialIcon } from "./SocialIcons";

const TITLE_LETTERS = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="w-full bg-background pt-[var(--navbar-h)] md:h-svh md:min-h-[540px] md:snap-start md:snap-always"
    >
      <div className="relative h-[calc(100svh-var(--navbar-h))] min-h-[560px] w-full overflow-hidden bg-background text-foreground [container-type:size] md:h-full md:min-h-0">
        {/* Background image layer — full-bleed */}
        <div
          className="animate-fade-in pointer-events-none absolute -inset-x-[3.5%] inset-y-0 z-0 overflow-hidden select-none"
          style={{ animationDelay: "0ms" }}
        >
          <Image
            src="/images/hero-bg.webp"
            alt=""
            width={578}
            height={750}
            priority
            unoptimized
            className="absolute left-1/2 top-[-66.24%] h-[238.85%] w-[260%] max-w-none -translate-x-1/2 md:left-0 md:w-full md:translate-x-0"
          />
          {/* Subtle vertical contrast fade on mobile so bottom text & icons stay crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/90 md:hidden" />
        </div>

        {/* Giant edge-to-edge PORTFOLIO headline — foreground in front of portrait on mobile (SEKO inspo), behind on desktop */}
        <h1
          aria-label="PORTFOLIO"
          className="animate-fade-in pointer-events-none absolute inset-x-0 bottom-[21%] z-20 flex w-full select-none items-center justify-between px-[1%] font-display text-[24.2cqw] font-normal leading-none text-accent md:bottom-auto md:top-[37.5%] md:z-10 md:-translate-y-1/2 md:px-[0.6%] md:text-[min(25.2cqw,56cqh)]"
          style={{ animationDelay: "120ms" }}
        >
          {TITLE_LETTERS.map((letter, index) => (
            <span
              key={index}
              className="flex-1 scale-y-[1.8] text-center md:scale-y-100"
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* Overlapping portrait image — rises right below navbar on mobile (behind PORTFOLIO), in front on desktop */}
        <Image
          src="/images/hero-portrait.webp"
          alt="Pulkit Sujaan portrait"
          width={1752}
          height={2336}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="animate-fade-in pointer-events-none absolute -top-[27%] left-1/2 z-10 h-[126%] w-auto max-w-none -translate-x-1/2 select-none md:top-auto md:bottom-0 md:left-[50.8%] md:z-20"
          style={{ animationDelay: "220ms" }}
        />

        {/* Mobile bottom gradient fade behind PORTFOLIO & metadata for sharp readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[42%] bg-gradient-to-t from-background via-background/80 to-transparent md:hidden"
        />

        {/* Bottom metadata row — stacked & readable on mobile, split edge-to-edge on desktop */}
        <div
          className="animate-fade-in absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-3.5 px-6 text-center font-pixel text-[13px] font-normal leading-snug tracking-[0.02em] text-foreground/90 md:bottom-[9%] md:flex-row md:items-end md:justify-between md:px-[4%] md:text-left md:text-[clamp(9px,1.08cqw,19px)] md:text-foreground/75"
          style={{ animationDelay: "320ms" }}
        >
          <div className="flex flex-col items-center gap-3.5 md:max-w-[33cqw] md:items-start md:gap-[clamp(0.5rem,2.6cqh,2rem)]">
            <p>{SITE.shortBio}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start md:gap-[clamp(0.45rem,1.4cqw,1.5rem)]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="p-1 text-foreground/85 transition-colors hover:text-accent md:p-0 md:text-foreground/70"
                >
                  <SocialIcon
                    label={social.label}
                    className="h-5 w-5 md:h-[clamp(11px,1.2cqw,19px)] md:w-[clamp(11px,1.2cqw,19px)]"
                  />
                </a>
              ))}
            </div>
          </div>

          <p className="whitespace-nowrap text-[12px] text-foreground/65 md:text-[inherit] md:text-foreground/75">
            {SITE.location}
          </p>
        </div>
      </div>
    </section>
  );
}
