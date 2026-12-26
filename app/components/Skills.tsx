import { SKILL_GROUPS } from "../data/portfolio";
import ScrollFade from "./ScrollFade";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative w-full scroll-mt-[var(--navbar-h)] bg-background text-foreground md:flex md:h-svh md:min-h-[540px] md:snap-start md:snap-always md:scroll-mt-0 md:flex-col md:justify-center md:pt-[var(--navbar-h)]"
    >
      <div className="flex w-full flex-col gap-10 px-6 py-20 md:gap-[clamp(2.5rem,6svh,4.5rem)] md:px-[4%] md:py-0">
        <ScrollFade>
          <div className="flex flex-col justify-between gap-4 border-b border-foreground/15 pb-6 md:flex-row md:items-end md:pb-[clamp(1.25rem,3svh,2.25rem)]">
            <h2 className="font-display text-[clamp(3.25rem,min(8.5vw,13svh),140px)] font-normal uppercase leading-[0.9] tracking-[-0.015em]">
              SKILLS &amp; STACK
            </h2>
            <p className="max-w-[38ch] font-sans text-[clamp(13px,1.1vw,18px)] font-normal text-foreground/65 md:text-right">
              Core technologies and tools I use to build fast, reliable products.
            </p>
          </div>
        </ScrollFade>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-[clamp(1.5rem,3vw,3rem)]">
          {SKILL_GROUPS.map((group, index) => (
            <ScrollFade key={group.index} delay={index * 90}>
              <div className="flex flex-col gap-4 border-t border-foreground/15 pt-5 md:border-t-0 md:pt-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-[13px] font-bold tracking-[0.12em] text-accent">
                    {group.index}
                  </span>
                  <h3 className="font-sans text-[clamp(16px,1.3vw,22px)] font-bold uppercase tracking-wide text-foreground">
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
