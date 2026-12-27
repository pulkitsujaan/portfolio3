import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import CopyEmailButton from "../components/CopyEmailButton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { SITE, SOCIAL_LINKS } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.name} — email, resume, and all social handles.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Pulkit Sujaan",
    description: `Get in touch with ${SITE.name} — email, resume, and all social handles.`,
    url: "https://pulkitsujaan.dev/contact",
  },
};

export default function ContactPage() {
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
                Contact
              </h1>
            </div>

            <div className="flex flex-col gap-2 md:items-end">
              <div className="flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-accent">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-accent"
                />
                <span>Available</span>
              </div>
              <p className="max-w-[40ch] font-sans text-[clamp(14px,1.15vw,18px)] text-foreground/75 md:text-right">
                {SITE.availability}
              </p>
            </div>
          </header>

          {/* Main 2-column layout: Minimal form on the left, handles on the right */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <ContactForm email={SITE.email} />

            <div className="flex flex-col gap-8">
              {/* Direct email + resume */}
              <div className="flex flex-col gap-4 border-b border-foreground/15 pb-8">
                <span className="font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-foreground/55">
                  Direct
                </span>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-[40px] min-w-0 items-center break-all font-sans text-[clamp(16px,1.5vw,24px)] font-normal text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:break-normal"
                  >
                    {SITE.email}
                  </a>
                  <CopyEmailButton email={SITE.email} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-sans text-[14px] text-foreground/65">
                    {SITE.location}
                  </span>
                  <a
                    href={SITE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-foreground/25 px-4 py-2 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground hover:bg-foreground/10"
                  >
                    <span>Resume (PDF)</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              {/* All handles */}
              <div className="flex flex-col">
                <span className="mb-3 font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-foreground/55">
                  Handles
                </span>

                <ul className="flex flex-col divide-y divide-foreground/15">
                  {SOCIAL_LINKS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-sans text-[clamp(16px,1.35vw,22px)] font-bold text-foreground transition-colors group-hover:text-accent">
                            {social.label}
                          </span>
                          {social.description && (
                            <span className="font-sans text-[13px] text-foreground/60">
                              {social.description}
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-3 font-sans text-[13px] text-foreground/70 transition-colors group-hover:text-accent">
                          <span className="hidden sm:inline">
                            {social.handle}
                          </span>
                          <span
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            ↗
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
