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
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-16 md:px-[75px] lg:grid-cols-[minmax(0,555px)_1fr] lg:gap-[107px] lg:py-[40px]">
        {/* Left column: red circle + portrait */}
        <div className="flex w-full justify-center lg:justify-start">
          <div className="relative flex w-full max-w-[555px] items-center justify-center">
            <img
              src="/images/work-ellipse.svg"
              alt=""
              width={549}
              height={549}
              className="pointer-events-none absolute left-1/2 top-[48%] z-0 h-auto w-[98.9%] -translate-x-1/2 -translate-y-1/2 select-none"
            />
            <img
              src="/images/work-portrait.png"
              alt="Pulkit Sujaan holding a microphone"
              className="relative z-10 h-auto w-full object-contain select-none"
            />
          </div>
        </div>

        {/* Right column: heading + project list */}
        <div className="flex flex-col gap-9 text-foreground lg:max-w-[590px]">
          <h2 className="font-display text-[clamp(3.75rem,10.4vw,150px)] font-normal uppercase leading-[0.88] tracking-[-0.02em]">
            <span className="block">MY</span>
            <span className="block">WORK</span>
          </h2>

          <div className="flex flex-col gap-9">
            {PROJECTS.map((project, index) => (
              <article
                key={index}
                className="flex flex-col gap-[18px] font-sans text-[16px] leading-normal md:text-[20px]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold">{project.title}</h3>
                  <span className="shrink-0 whitespace-nowrap font-normal italic">
                    {project.date}
                  </span>
                </div>
                <p className="text-justify font-normal">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
