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
    <header className="w-full bg-background font-sans text-[20px] font-normal leading-normal text-foreground">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[115px] w-full max-w-[1438px] items-start justify-between px-6 pt-[56px] pb-[37px] md:pl-[87px] md:pr-[121px]"
      >
        <span className="shrink-0 whitespace-nowrap">PULKIT SUJAAN</span>
        <time className="shrink-0 whitespace-nowrap" suppressHydrationWarning>
          {currentDate || "\u00A0"}
        </time>
      </nav>
    </header>
  );
}
