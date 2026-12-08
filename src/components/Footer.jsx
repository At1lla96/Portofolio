import { nav, site } from "../data/site.js";
import { ArrowUpRight } from "./ui/Icons.jsx";
import PhoneReveal from "./ui/PhoneReveal.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr]">
          <div>
            <p className="font-display text-[1.5rem] uppercase leading-none tracking-[0.01em]">
              OG<span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-[30ch] text-[0.9rem] leading-relaxed text-muted">
              {site.legalName} — full-stack web developer. Booking systems, dashboards and landing
              pages, built and handed over.
            </p>
            <a
              href={site.fiverr}
              target="_blank"
              rel="noreferrer"
              className="link-underline mt-5 inline-flex items-center gap-2 text-[0.88rem]"
            >
              Hire me on Fiverr
              <ArrowUpRight size={13} />
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.7rem] uppercase tracking-[0.16em] text-faint">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[0.9rem] text-muted transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.7rem] uppercase tracking-[0.16em] text-faint">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-muted">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <PhoneReveal className="text-[0.9rem]" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-11 flex flex-col gap-2 border-t border-line pt-6 text-[0.76rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Built with React, Vite and Tailwind CSS. Hosted on GitHub Pages.</p>
        </div>
      </div>
    </footer>
  );
}
