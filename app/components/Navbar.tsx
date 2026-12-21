"use client";

import { useEffect, useState } from "react";

function formatCurrentDate(date: Date): string {
  return date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toUpperCase();
}

export default function Navbar() {
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    setCurrentDate(formatCurrentDate(new Date()));
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-background font-sans text-[clamp(14px,1.39vw,26px)] font-normal leading-normal text-foreground">
      <nav
        aria-label="Primary"
        className="flex h-[var(--navbar-h)] w-full items-center justify-between px-6 md:px-[4%] md:pt-[min(19px,2svh)]"
      >
        <span className="shrink-0 whitespace-nowrap">PULKIT SUJAAN</span>
        <time className="shrink-0 whitespace-nowrap" suppressHydrationWarning>
          {currentDate || "\u00A0"}
        </time>
      </nav>
    </header>
  );
}
