import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import WorkShowcase from "../components/WorkShowcase";
import { PROJECTS, SITE } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected engineering projects and freelance work by ${SITE.name}.`,
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | Pulkit Sujaan",
    description: `Selected engineering projects and freelance work by ${SITE.name}.`,
    url: "https://pulkitsujaan.dev/work",
  },
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 px-6 pt-[calc(var(--navbar-h)+clamp(2rem,6svh,5rem))] pb-16 md:px-[4%] md:pb-24">
        <div className="flex flex-col gap-12 md:gap-16">
          {/* Page header */}
          <header className="flex flex-col gap-6 border-b border-foreground/15 pb-10 md:flex-row md:items-end md:justify-between md:pb-12">
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                className="relative z-10 inline-flex min-h-[40px] w-fit items-center font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-foreground/60 transition-colors hover:text-accent md:min-h-0"
              >
                ← Back home
              </Link>
              <h1 className="font-display text-[clamp(3.75rem,9vw,144px)] font-normal uppercase leading-[0.88] tracking-[-0.015em] text-foreground">
                My Work
              </h1>
            </div>

            <p className="max-w-[42ch] font-sans text-[clamp(15px,1.2vw,20px)] font-normal leading-relaxed text-foreground/75 md:text-right">
              Selected engineering projects, frontend systems, and client builds
              focused on clarity, speed, and maintainability.
            </p>
          </header>

          <WorkShowcase projects={PROJECTS} />

          {/* Bottom CTA */}
          <section className="flex flex-col items-start justify-between gap-6 border-t border-foreground/15 pt-12 md:flex-row md:items-center md:pt-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal uppercase leading-none text-foreground">
                Have a role or project in mind?
              </h2>
              <p className="mt-2 font-sans text-[15px] text-foreground/70 md:text-[17px]">
                {SITE.availability}
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-3 bg-foreground px-7 py-4 font-sans text-[14px] font-bold uppercase tracking-[0.08em] text-background transition-colors hover:bg-accent hover:text-foreground sm:w-auto"
            >
              <span>Get in touch</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
