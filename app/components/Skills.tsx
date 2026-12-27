import { SKILL_GROUPS } from "../data/portfolio";
import ScrollFade from "./ScrollFade";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative w-full scroll-mt-[var(--navbar-h)] bg-background text-foreground lg:flex lg:h-svh lg:min-h-[540px] lg:snap-start lg:snap-always lg:scroll-mt-0 lg:flex-col lg:justify-center lg:pt-[var(--navbar-h)]"
    >
      <div className="flex w-full flex-col gap-7 px-6 py-10 md:gap-10 md:px-[4%] md:py-20 lg:gap-[clamp(2.5rem,6svh,4.5rem)] lg:py-0">
        <ScrollFade>
          <div className="flex flex-col justify-between gap-4 border-b border-foreground/15 pb-6 md:flex-row md:items-end lg:pb-[clamp(1.25rem,3svh,2.25rem)]">
            <h2 className="font-display text-[clamp(3.25rem,min(8.5vw,13svh),140px)] font-normal uppercase leading-[0.94] tracking-[-0.015em] lg:leading-[0.9]">
              SKILLS &amp; STACK
            </h2>
            <p className="max-w-[38ch] font-sans text-[clamp(14px,1.1vw,18px)] font-normal text-foreground/65 md:text-right">
              Core technologies and tools I use to build fast, reliable products.
            </p>
          </div>
        </ScrollFade>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:gap-x-10 md:gap-y-10 lg:grid-cols-4 lg:gap-[clamp(1.5rem,3vw,3rem)]">
          {SKILL_GROUPS.map((group, index) => (
            <ScrollFade key={group.index} delay={index * 90}>
              <div className="flex flex-col gap-3 border-t border-foreground/15 pt-5 sm:gap-4 lg:border-t-0 lg:pt-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-sans text-[12px] font-bold tracking-[0.14em] text-accent sm:text-[13px]">
                    {group.index}
                  </span>
                  <h3 className="font-sans text-[clamp(15px,1.3vw,22px)] font-bold uppercase leading-snug tracking-wide text-foreground">
                    {group.title}
                  </h3>
                </div>

                <ul className="flex flex-col gap-2 font-sans text-[clamp(14px,1.1vw,18px)] font-normal text-foreground/80">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
