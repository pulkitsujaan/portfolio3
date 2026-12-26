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
      <div className="relative aspect-[1438/846] w-full overflow-hidden bg-background text-foreground [container-type:size] md:aspect-auto md:h-full">
        {/* Background image layer — full-bleed, matches Figma vertical crop window (h-[238.85%] top-[-66.24%]) */}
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
            className="absolute left-0 top-[-66.24%] h-[238.85%] w-full max-w-none"
          />
        </div>

        {/* Giant edge-to-edge PORTFOLIO headline */}
        <h1
          aria-label="PORTFOLIO"
          className="animate-fade-in pointer-events-none absolute inset-x-0 top-[37.5%] z-10 flex w-full -translate-y-1/2 select-none items-center justify-between px-[0.6%] font-display text-[min(25.2cqw,56cqh)] font-normal leading-none text-accent"
          style={{ animationDelay: "120ms" }}
        >
          {TITLE_LETTERS.map((letter, index) => (
            <span key={index} className="flex-1 text-center">
              {letter}
            </span>
          ))}
        </h1>

        {/* Overlapping portrait image — height-scaled so head sits cleanly above PORTFOLIO and bottom stays flush */}
        <Image
          src="/images/hero-portrait.webp"
          alt="Pulkit Sujaan portrait"
          width={1752}
          height={2336}
          priority
          sizes="(max-width: 768px) 60vw, 50vw"
          className="animate-fade-in pointer-events-none absolute bottom-0 left-[50.8%] z-20 h-[126%] w-auto max-w-none -translate-x-1/2 select-none"
          style={{ animationDelay: "220ms" }}
        />

        {/* Bottom metadata row spanning full width, aligned with the navbar */}
        <div
          className="animate-fade-in absolute inset-x-0 bottom-[9%] z-30 flex items-end justify-between px-6 font-pixel text-[clamp(9px,1.08cqw,19px)] font-normal leading-snug tracking-[0.02em] text-foreground/75 md:px-[4%]"
          style={{ animationDelay: "320ms" }}
        >
          <div className="flex max-w-[33cqw] flex-col gap-[clamp(0.5rem,2.6cqh,2rem)]">
            <p>{SITE.shortBio}</p>
            <div className="flex flex-wrap items-center gap-[clamp(0.45rem,1.4cqw,1.5rem)]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="text-foreground/70 transition-colors hover:text-accent"
                >
                  <SocialIcon
                    label={social.label}
                    className="h-[clamp(11px,1.2cqw,19px)] w-[clamp(11px,1.2cqw,19px)]"
                  />
                </a>
              ))}
            </div>
          </div>

          <p className="whitespace-nowrap">{SITE.location}</p>
        </div>
      </div>
    </section>
  );
}
