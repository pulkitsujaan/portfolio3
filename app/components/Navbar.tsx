"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { SITE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "WORK", href: "/work" },
  { label: "CONTACT", href: "/contact" },
];

const emptySubscribe = () => () => {};

function formatCurrentDate(date: Date): string {
  return date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toUpperCase();
}

function getClientDate() {
  return formatCurrentDate(new Date());
}

function getServerDate() {
  return "";
}

export default function Navbar() {
  const pathname = usePathname();
  const currentDate = useSyncExternalStore(
    emptySubscribe,
    getClientDate,
    getServerDate
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-background font-sans text-[clamp(12px,1.2vw,20px)] font-normal leading-normal text-foreground">
      <nav
        aria-label="Primary"
        className="flex h-[var(--navbar-h)] w-full items-center justify-between gap-4 px-6 md:px-[4%] md:pt-[min(19px,2svh)]"
      >
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap transition-opacity hover:opacity-75"
        >
          {SITE.name}
        </Link>

        <div className="flex items-center gap-5 md:gap-[clamp(1.75rem,3.5vw,3.5rem)]">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap transition-colors hover:text-accent ${
                  isActive
                    ? "text-accent underline decoration-from-font underline-offset-4"
                    : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <time
            className="hidden shrink-0 whitespace-nowrap text-foreground/75 sm:inline"
            suppressHydrationWarning
          >
            {currentDate || "\u00A0"}
          </time>
        </div>
      </nav>
    </header>
  );
}
