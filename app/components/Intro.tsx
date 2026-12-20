export default function Intro() {
  return (
    <section
      aria-label="Introduction"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-20 md:px-[85px] lg:grid-cols-[minmax(0,656px)_1fr] lg:gap-[67px] lg:py-[90px]">
        {/* Left column: display heading + bio + contact */}
        <div className="flex flex-col gap-12 lg:gap-[125px]">
          <h2 className="font-display text-[clamp(3.75rem,10.4vw,150px)] font-normal uppercase leading-[0.92] tracking-[-0.02em] text-foreground">
            <span className="block">HELLO, I’M</span>
            <span className="block">PULKIT</span>
            <span className="block">SUJAAN</span>
          </h2>

          <div className="flex flex-col gap-8 font-sans text-[16px] font-normal leading-normal text-foreground md:text-[20px] lg:gap-[56px]">
            <p className="max-w-[656px]">
              regular textregular textregular textregular textregular
              textregular textregular textregular textregular textregular
              textregular textregular textregular textregular textregular text
            </p>

            <div className="flex flex-wrap items-center justify-between gap-x-[51px] gap-y-4">
              <a
                href="mailto:pulkitsujaan.work@gmail.com"
                className="transition-opacity hover:opacity-75"
              >
                pulkitsujaan.work
                <span className="underline decoration-from-font [text-underline-position:from-font]">
                  @gmail.com
                </span>
              </a>
              <span className="shrink-0">@pulkitsujaan</span>
            </div>
          </div>
        </div>

        {/* Right column: red circle + grayscale portrait */}
        <div className="flex w-full justify-center lg:justify-end">
          <div className="relative flex w-full max-w-[586px] items-center justify-center">
            <img
              src="/images/intro-ellipse.svg"
              alt=""
              width={397}
              height={397}
              className="pointer-events-none absolute left-[48%] top-[53%] z-0 h-auto w-[68%] -translate-x-1/2 -translate-y-1/2 select-none"
            />
            <img
              src="/images/intro-portrait.png"
              alt="Pulkit Sujaan speaking into a microphone"
              className="relative z-10 h-auto w-full object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
