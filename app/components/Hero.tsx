import { HERO_SOCIALS, SITE } from "../data/portfolio";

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
          <img
            src="/images/hero-bg.png"
            alt=""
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
        <img
          src="/images/hero-portrait.png"
          alt="Pulkit Sujaan portrait"
          className="animate-fade-in pointer-events-none absolute bottom-0 left-[50.8%] z-20 h-[126%] w-auto max-w-none -translate-x-1/2 select-none"
          style={{ animationDelay: "220ms" }}
        />

        {/* Bottom metadata row spanning full width, aligned with the navbar */}
        <div
          className="animate-fade-in absolute inset-x-0 bottom-[9%] z-30 flex items-end justify-between px-6 font-sans text-[clamp(10px,1.45cqw,26px)] font-normal leading-snug text-foreground md:px-[4%]"
          style={{ animationDelay: "320ms" }}
        >
          <div className="flex max-w-[33cqw] flex-col gap-[clamp(0.5rem,3.2cqh,2.5rem)]">
            <p>{SITE.shortBio}</p>
            <div className="flex items-center gap-[clamp(1.5rem,12cqw,14rem)]">
              {HERO_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit whitespace-nowrap transition-opacity hover:opacity-75"
                >
                  {social.label}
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
