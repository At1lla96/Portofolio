import { useEffect, useState } from "react";
import { nav, site } from "../data/site.js";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./ui/Icons.jsx";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1180px] items-center gap-1 rounded-full border border-black/5 bg-ivory p-1.5 pl-4 text-[#17100c] shadow-[0_18px_40px_-24px_rgba(40,10,0,.8)] sm:p-2 sm:pl-5"
      >
        <a
          href="#top"
          className="font-display text-[1.05rem] uppercase leading-none tracking-[0.02em]"
          aria-label="Bogdan Ogrin — back to top"
        >
          OG<span className="text-accent">.</span>
        </a>

        <ul className="ml-4 hidden items-center md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3 py-2 text-[0.88rem] font-medium text-[#17100c]/75 transition-colors hover:bg-black/[0.06] hover:text-[#17100c]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1">
        <a
          href={site.fiverr}
          target="_blank"
          rel="noreferrer"
          className="btn btn-solid hidden h-10 min-h-0 gap-2 px-3 text-[0.85rem] sm:inline-flex sm:px-4"
        >
          <span className="hidden sm:inline">Hire me</span>
          <span className="sm:hidden">Hire</span>
          <span className="arrow-badge h-6 w-6">
            <ArrowUpRight size={13} />
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full text-[#17100c] transition-colors hover:bg-black/[0.06] md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <MenuIcon />
        </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col bg-canvas md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="wrap flex items-center justify-between pt-5">
            <span className="font-display text-lg uppercase">
              OG<span className="text-accent">.</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink"
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="wrap mt-8 flex flex-1 flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-5 text-[1.6rem] tracking-tight text-ink"
              >
                {item.label}
                <ArrowUpRight size={20} className="text-faint" />
              </a>
            ))}
            <div className="mt-auto pb-10 pt-8">
              <a
                href={site.fiverr}
                target="_blank"
                rel="noreferrer"
                className="btn btn-solid w-full"
                onClick={() => setOpen(false)}
              >
                Hire me on Fiverr
                <ArrowUpRight />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="btn btn-ghost mt-3 w-full"
                onClick={() => setOpen(false)}
              >
                {site.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
