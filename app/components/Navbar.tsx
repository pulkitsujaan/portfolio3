"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "WORK", href: "/work" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-foreground/10 bg-background/90 font-sans text-[11px] font-normal leading-normal tracking-[0.06em] text-foreground backdrop-blur-md sm:text-[12px] md:border-b-0 md:bg-background md:text-[clamp(14px,1.2vw,20px)] md:tracking-normal md:backdrop-blur-none">
      <nav
        aria-label="Primary"
        className="flex h-[var(--navbar-h)] w-full flex-row items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 md:px-[4%] md:pt-[min(16px,2svh)]"
      >
        <Link
          href="/"
          className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap text-[14px] font-bold tracking-[0.08em] transition-opacity hover:opacity-75 sm:text-[15px] md:min-h-0 md:font-normal md:text-[inherit] md:tracking-normal"
        >
          {SITE.name}
        </Link>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-5 md:gap-[clamp(1.75rem,3.5vw,3.5rem)]">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-accent md:min-h-0 ${
                  isActive
                    ? "text-accent underline decoration-from-font underline-offset-4"
                    : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap text-accent transition-opacity hover:opacity-80 md:min-h-0"
          >
            RESUME{" "}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
