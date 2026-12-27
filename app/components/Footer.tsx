import { SITE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-foreground/10 px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] font-sans text-[12px] uppercase tracking-[0.12em] text-foreground/55 md:px-[4%] md:text-[13px]">
      <span>© {SITE.name}</span>
      <span>{SITE.location}</span>
    </footer>
  );
}
