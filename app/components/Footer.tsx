import { SITE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-foreground/10 px-6 py-6 font-sans text-[12px] uppercase tracking-[0.12em] text-foreground/55 md:px-[4%] md:text-[13px]">
      <span>© {SITE.name}</span>
      <span>{SITE.location}</span>
    </footer>
  );
}
