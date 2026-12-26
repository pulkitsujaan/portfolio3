import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "../data/portfolio";
import ScrollFade from "./ScrollFade";

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured).slice(
  0,
  2
);

export default function Work() {
  return (
    <section
      id="work"
      aria-label="My Work"
      className="relative w-full scroll-mt-[var(--navbar-h)] overflow-hidden bg-background text-foreground md:h-svh md:min-h-[540px] md:snap-start md:snap-always md:scroll-mt-0 md:pt-[var(--navbar-h)]"
    >
      <div className="relative flex w-full flex-col gap-8 px-6 py-16 md:grid md:h-full md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-rows-[minmax(0,1fr)] md:items-center md:gap-8 md:overflow-visible md:px-[4%] md:py-0">
        {/* Desktop left portrait + red circle (flush bottom) */}
        <div className="pointer-events-none hidden md:absolute md:bottom-0 md:left-[4%] md:z-10 md:flex md:h-[104svh] md:w-auto md:items-end md:justify-start">
          <ScrollFade className="h-full" delay={120} offsetY={36}>
            <div className="relative flex h-full max-h-full w-auto aspect-[1536/2684] items-end justify-center">
              <Image
                src="/images/work-ellipse.svg"
                alt=""
                width={549}
                height={549}
                unoptimized
                className="pointer-events-none absolute left-1/2 top-[56%] z-0 h-auto w-[108%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
              />
              <Image
                src="/images/work-portrait.webp"
                alt="Pulkit Sujaan holding a microphone"
                width={1536}
                height={2684}
                sizes="35vw"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
              />
            </div>
          </ScrollFade>
        </div>

        {/* Spacer for desktop left column */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Mobile header row: heading + compact portrait badge */}
        <div className="flex items-end justify-between gap-4 border-b border-foreground/15 pb-6 md:hidden">
          <ScrollFade>
            <h2 className="font-display text-[clamp(3.25rem,16vw,4.75rem)] font-normal uppercase leading-[0.88] tracking-[-0.015em] text-foreground">
              <span className="block">MY</span>
              <span className="block">WORK</span>
            </h2>
          </ScrollFade>

          <ScrollFade delay={100}>
            <div className="relative flex h-[170px] w-auto shrink-0 aspect-[1536/2684] items-end justify-center">
              <Image
                src="/images/work-ellipse.svg"
                alt=""
                width={549}
                height={549}
                unoptimized
                className="pointer-events-none absolute left-1/2 top-[56%] z-0 h-auto w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
              />
              <Image
                src="/images/work-portrait.webp"
                alt="Pulkit Sujaan holding a microphone"
                width={1536}
                height={2684}
                sizes="120px"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
              />
            </div>
          </ScrollFade>
        </div>

        {/* Right column: heading (desktop) + featured projects + redirect to /work */}
        <div className="relative z-20 flex w-full flex-col justify-center gap-6 text-foreground md:max-w-[680px] md:gap-[clamp(1.25rem,3.5svh,2.5rem)]">
          <ScrollFade className="hidden md:block">
            <h2 className="font-display text-[clamp(3.75rem,min(10.5vw,16svh),180px)] font-normal uppercase leading-[0.88] tracking-[-0.015em]">
              <span className="block">MY</span>
              <span className="block">WORK</span>
            </h2>
          </ScrollFade>

          <ScrollFade delay={120}>
            <div className="flex flex-col divide-y divide-foreground/15 md:divide-y-0 md:gap-[clamp(1rem,3svh,2rem)]">
              {FEATURED_PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work#${project.slug}`}
                  className="group flex flex-col gap-2 py-5 first:pt-0 font-sans text-[15px] leading-relaxed transition-opacity hover:opacity-80 md:gap-[clamp(0.35rem,1svh,0.7rem)] md:py-0 md:text-[clamp(14px,min(1.15vw,2svh),20px)] md:leading-normal"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[18px] font-bold transition-colors group-hover:text-accent md:text-[inherit]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap text-[13px] font-normal italic text-foreground/75 md:text-[inherit]">
                      {project.date}
                    </span>
                  </div>
                  <p className="line-clamp-3 font-normal text-foreground/85 md:line-clamp-2 md:text-foreground/90">
                    {project.summary}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-foreground/60 md:text-[clamp(11px,0.9vw,14px)] md:tracking-wide">
                    {project.role} · {project.stack.slice(0, 3).join(" / ")}
                  </p>
                </Link>
              ))}
            </div>
          </ScrollFade>

          <ScrollFade delay={200}>
            <Link
              href="/work"
              className="group inline-flex w-full items-center justify-center gap-2 border border-accent/60 px-6 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-foreground md:w-fit md:justify-start md:border-0 md:p-0 md:text-[clamp(13px,1vw,16px)] md:tracking-[0.12em] md:hover:bg-transparent md:hover:text-accent md:hover:opacity-80"
            >
              <span>View all work</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </ScrollFade>
        </div>
      </div>
    </section>
  );
}
