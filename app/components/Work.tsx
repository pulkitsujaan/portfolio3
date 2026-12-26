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
      <div className="relative aspect-[1438/846] w-full overflow-hidden [container-type:size] md:aspect-auto md:grid md:h-full md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-rows-[minmax(0,1fr)] md:items-center md:gap-8 md:overflow-visible md:px-[4%] md:[container-type:normal]">
        {/* Left column: red circle + portrait anchored flush to the bottom */}
        <div className="pointer-events-none absolute bottom-0 left-[4%] z-10 flex h-[112%] w-auto items-end justify-start md:h-[104svh]">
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
                sizes="(max-width: 768px) 45vw, 35vw"
                className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
              />
            </div>
          </ScrollFade>
        </div>

        {/* Spacer for desktop left column */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Right column: heading + featured projects + redirect to /work */}
        <div className="relative z-20 ml-auto flex h-full w-[56cqw] flex-col justify-center gap-[3.5cqh] pr-[4%] text-foreground md:ml-0 md:w-full md:max-w-[680px] md:gap-[clamp(1.25rem,3.5svh,2.5rem)] md:pr-0">
          <ScrollFade>
            <h2 className="font-display text-[min(10.5cqw,18cqh)] font-normal uppercase leading-[0.88] tracking-[-0.015em] md:text-[clamp(3.75rem,min(10.5vw,16svh),180px)]">
              <span className="block">MY</span>
              <span className="block">WORK</span>
            </h2>
          </ScrollFade>

          <ScrollFade delay={120}>
            <div className="flex flex-col gap-[3cqh] md:gap-[clamp(1rem,3svh,2rem)]">
              {FEATURED_PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work#${project.slug}`}
                  className="group flex flex-col gap-[1cqh] font-sans text-[clamp(6.5px,1.8cqw,14px)] leading-snug transition-opacity hover:opacity-80 md:gap-[clamp(0.35rem,1svh,0.7rem)] md:text-[clamp(14px,min(1.15vw,2svh),20px)] md:leading-normal"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-bold transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap font-normal italic text-foreground/75">
                      {project.date}
                    </span>
                  </div>
                  <p className="line-clamp-2 font-normal text-foreground/90">
                    {project.summary}
                  </p>
                  <p className="hidden text-[clamp(11px,0.9vw,14px)] uppercase tracking-wide text-foreground/60 md:block">
                    {project.role} · {project.stack.slice(0, 3).join(" / ")}
                  </p>
                </Link>
              ))}
            </div>
          </ScrollFade>

          <ScrollFade delay={220}>
            <Link
              href="/work"
              className="group inline-flex w-fit items-center gap-2 font-sans text-[clamp(7px,1.8cqw,13px)] font-bold uppercase tracking-[0.12em] text-accent transition-opacity hover:opacity-80 md:text-[clamp(13px,1vw,16px)]"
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
