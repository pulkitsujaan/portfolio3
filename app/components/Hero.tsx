const TITLE_LETTERS = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative aspect-[1438/846] w-full overflow-hidden bg-background text-foreground [container-type:inline-size]"
    >
      {/* Background image layer — matches Figma crop window (h-[238.85%] top-[-66.24%]) */}
      <div className="pointer-events-none absolute -inset-x-[3.5%] inset-y-0 z-0 overflow-hidden select-none">
        <img
          src="/images/hero-bg.png"
          alt=""
          className="absolute left-0 top-[-66.24%] h-[238.85%] w-full max-w-none"
        />
      </div>

      {/* Giant edge-to-edge PORTFOLIO headline */}
      <h1
        aria-label="PORTFOLIO"
        className="pointer-events-none absolute inset-x-0 top-[41.6%] z-10 flex w-full -translate-y-1/2 select-none items-center justify-between px-[0.4%] font-display text-[24.4cqw] font-normal leading-none text-accent"
      >
        {TITLE_LETTERS.map((letter, index) => (
          <span key={index} className="flex-1 text-center">
            {letter}
          </span>
        ))}
      </h1>

      {/* Overlapping portrait image — exact Figma frame (740x941 anchored to bottom, left center 51.9%) */}
      <div className="pointer-events-none absolute bottom-0 left-[51.9%] z-20 aspect-[740/941] w-[51.5%] -translate-x-1/2 overflow-hidden select-none">
        <img
          src="/images/hero-portrait.png"
          alt="Pulkit Sujaan portrait"
          className="absolute left-0 top-[-0.04%] h-[104.9%] w-full max-w-none"
        />
      </div>

      {/* Bottom metadata row inside the gray band (above the dark rail bar) */}
      <div className="absolute inset-x-0 top-[71.2%] z-30 flex items-end justify-between px-[2.85%] font-sans text-[clamp(10px,1.39cqw,28px)] font-normal leading-normal text-foreground">
        <div className="flex flex-col gap-[clamp(0.75rem,3.4cqw,4rem)]">
          <p className="whitespace-nowrap">
            lorem epsum very nice text about me
          </p>
          <div className="flex items-center gap-[clamp(1.5rem,15.2cqw,18rem)]">
            <a
              href="#socials"
              className="w-fit transition-opacity hover:opacity-75"
            >
              socials
            </a>
            <a
              href="#socials"
              className="w-fit transition-opacity hover:opacity-75"
            >
              socials
            </a>
          </div>
        </div>

        <p className="whitespace-nowrap pr-[2.2%]">anycity, ST. LOUIS</p>
      </div>
    </section>
  );
}
