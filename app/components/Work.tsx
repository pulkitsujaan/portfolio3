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
      className="relative w-full scroll-mt-[var(--navbar-h)] overflow-hidden border-b border-foreground/10 bg-background text-foreground lg:h-svh lg:min-h-[540px] lg:snap-start lg:snap-always lg:scroll-mt-0 lg:border-b-0 lg:pt-[var(--navbar-h)]"
    >
      <div className="relative flex w-full flex-col gap-6 px-6 py-10 md:grid md:grid-cols-2 md:items-center md:gap-8 md:px-[4%] md:py-14 lg:h-full lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-rows-[minmax(0,1fr)] lg:items-center lg:gap-8 lg:overflow-visible lg:py-0">
        {/* Tablet & Desktop left portrait + red circle (centered horizontally & vertically in left half on md, flush absolute on lg) */}
        <div className="pointer-events-none hidden md:flex md:items-center md:justify-center md:self-center lg:absolute lg:bottom-0 lg:left-[4%] lg:z-10 lg:h-[104svh] lg:w-auto lg:items-end lg:justify-start lg:self-end">
          <ScrollFade className="md:w-full lg:h-full lg:w-auto" delay={120} offsetY={36}>
            <div className="relative mx-auto flex aspect-[1536/2684] w-full max-w-[300px] items-end justify-center lg:mx-0 lg:h-full lg:max-h-full lg:w-auto lg:max-w-none">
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
                sizes="(max-width: 1024px) 38vw, 35vw"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none md:[mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] lg:[mask-image:none]"
              />
            </div>
          </ScrollFade>
        </div>

        {/* Spacer for desktop left column */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Mobile header row: portrait (left) + heading (right), flushed to divider */}
        <div className="flex items-end justify-between gap-3 border-b border-foreground/15 md:hidden">
          <ScrollFade delay={100}>
            <div className="relative flex h-[clamp(182px,49vw,214px)] w-auto shrink-0 aspect-[1536/2684] items-end justify-center pl-1">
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
                sizes="150px"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
              />
            </div>
          </ScrollFade>

          <ScrollFade className="pb-2">
            <h2 className="text-right font-display text-[clamp(4rem,20.5vw,5.25rem)] font-normal uppercase leading-[0.94] tracking-[-0.015em] text-foreground">
              <span className="block">MY</span>
              <span className="block">WORK</span>
            </h2>
          </ScrollFade>
        </div>

        {/* Right column: heading (tablet/desktop) + featured projects + redirect to /work */}
        <div className="relative z-20 flex w-full flex-col justify-center gap-6 text-foreground lg:max-w-[680px] lg:gap-[clamp(1.25rem,3.5svh,2.5rem)]">
          <ScrollFade className="hidden md:block">
            <h2 className="font-display text-[clamp(3.75rem,min(9vw,15svh),180px)] font-normal uppercase leading-[0.92] tracking-[-0.015em] lg:leading-[0.88]">
              <span className="block">MY</span>
              <span className="block">WORK</span>
            </h2>
          </ScrollFade>

          <ScrollFade delay={120}>
            <div className="flex flex-col divide-y divide-foreground/15 lg:divide-y-0 lg:gap-[clamp(1rem,3svh,2rem)]">
              {FEATURED_PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work#${project.slug}`}
                  className="group flex flex-col gap-2 py-4 first:pt-0 font-sans text-[15px] leading-relaxed transition-opacity hover:opacity-80 lg:gap-[clamp(0.35rem,1svh,0.7rem)] lg:py-0 lg:text-[clamp(14px,min(1.15vw,2svh),20px)] lg:leading-normal"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[18px] font-bold transition-colors group-hover:text-accent lg:text-[inherit]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap text-[13px] font-normal italic text-foreground/75 lg:text-[inherit]">
                      {project.date}
                    </span>
                  </div>
                  <p className="line-clamp-3 font-normal text-foreground/85 lg:line-clamp-2 lg:text-foreground/90">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.09em] text-foreground/60 lg:text-[clamp(11px,0.9vw,14px)] lg:tracking-wide">
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.stack.slice(0, 3).join(" / ")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollFade>

          <ScrollFade delay={200}>
            <Link
              href="/work"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-accent/60 px-6 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-foreground md:w-fit lg:min-h-0 lg:justify-start lg:border-0 lg:p-0 lg:text-[clamp(13px,1vw,16px)] lg:tracking-[0.12em] lg:hover:bg-transparent lg:hover:text-accent lg:hover:opacity-80"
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
