import Link from "next/link";
import { SITE } from "../data/portfolio";
import Footer from "./Footer";
import ScrollFade from "./ScrollFade";

export default function GetInTouch() {
  return (
    <section
      id="get-in-touch"
      aria-label="Get in Touch"
      className="relative flex w-full scroll-mt-[var(--navbar-h)] flex-col justify-between bg-background text-foreground lg:h-svh lg:min-h-[540px] lg:snap-start lg:snap-always lg:scroll-mt-0 lg:pt-[var(--navbar-h)]"
    >
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center md:px-[4%] md:py-20 lg:py-0">
        <ScrollFade>
          <div className="mb-5 flex items-center justify-center gap-2.5 font-sans text-[12px] font-bold uppercase tracking-[0.2em] text-accent md:mb-6 md:text-[13px]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-accent"
            />
            <span>Get in Touch</span>
          </div>
        </ScrollFade>

        <ScrollFade delay={90}>
          <h2 className="font-display text-[clamp(3.25rem,min(9vw,14svh),156px)] font-normal uppercase leading-[0.96] tracking-[-0.015em] text-foreground lg:leading-[0.94]">
            Let’s build something.
          </h2>
        </ScrollFade>

        <ScrollFade delay={160}>
          <p className="mt-5 max-w-[48ch] font-sans text-[clamp(15px,1.25vw,22px)] font-normal leading-relaxed text-foreground/75 md:mt-7">
            {SITE.availability}
          </p>
        </ScrollFade>

        <ScrollFade delay={230} className="w-full sm:w-auto">
          <div className="mx-auto mt-9 flex w-full max-w-[280px] flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4 md:mt-11">
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-foreground px-7 py-3.5 font-sans text-[14px] font-bold uppercase tracking-[0.08em] text-background transition-colors hover:bg-accent hover:text-foreground sm:w-auto md:px-9 md:py-4 md:text-[15px]"
            >
              <span>Contact me</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-foreground/30 px-7 py-3.5 font-sans text-[14px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-foreground hover:bg-foreground/10 sm:w-auto md:px-9 md:py-4 md:text-[15px]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                className="h-4 w-4 shrink-0"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 2v6h6M8 13h8M8 17h5"
                />
              </svg>
              <span>Resume</span>
            </a>
          </div>
        </ScrollFade>
      </div>

      <Footer />
    </section>
  );
}
