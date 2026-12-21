const PROJECTS = [
  {
    title: "Project 1",
    date: "Jan 2026",
    description:
      "Lorem ipsum some regular dude shit that this project is about and seriously nobody cares",
  },
  {
    title: "Project 1",
    date: "Jan 2026",
    description:
      "Lorem ipsum some regular dude shit that this project is about and seriously nobody cares",
  },
];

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
          <div className="relative flex h-full max-h-full w-auto aspect-[1536/2684] items-end justify-center">
            <img
              src="/images/work-ellipse.svg"
              alt=""
              width={549}
              height={549}
              className="pointer-events-none absolute left-1/2 top-[56%] z-0 h-auto w-[108%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
            />
            <img
              src="/images/work-portrait.png"
              alt="Pulkit Sujaan holding a microphone"
              className="relative z-10 h-full max-h-full w-auto object-contain object-bottom select-none"
            />
          </div>
        </div>

        {/* Spacer for desktop left column */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Right column: heading + project list */}
        <div className="relative z-20 ml-auto flex h-full w-[56cqw] flex-col justify-center gap-[5cqh] pr-[4%] text-foreground md:ml-0 md:w-full md:max-w-[680px] md:gap-[clamp(1.75rem,4.5svh,3rem)] md:pr-0">
          <h2 className="font-display text-[min(10.5cqw,18cqh)] font-normal uppercase leading-[0.88] tracking-[-0.015em] md:text-[clamp(3.75rem,min(10.5vw,16svh),180px)]">
            <span className="block">MY</span>
            <span className="block">WORK</span>
          </h2>

          <div className="flex flex-col gap-[4cqh] md:gap-[clamp(1.25rem,3.5svh,2.5rem)]">
            {PROJECTS.map((project, index) => (
              <article
                key={index}
                className="flex flex-col gap-[1.5cqh] font-sans text-[clamp(6.5px,1.85cqw,14px)] leading-snug md:gap-[clamp(0.4rem,1.2svh,0.9rem)] md:text-[clamp(15px,min(1.25vw,2.2svh),22px)] md:leading-normal"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold">{project.title}</h3>
                  <span className="shrink-0 whitespace-nowrap font-normal italic">
                    {project.date}
                  </span>
                </div>
                <p className="font-normal">{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
