import { asset } from "../lib/asset.js";
import { heroFacts, site } from "../data/site.js";
import { ArrowUpRight } from "./ui/Icons.jsx";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[14%] h-[620px] w-[min(1080px,120%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,42,0.36),rgba(255,106,42,0))] blur-2xl"
      />

      <div className="wrap relative pb-10 pt-7 sm:pt-9">
        <div className="hero-enter flex items-center justify-between gap-4">
          <p className="label">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Available for freelance work
          </p>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.18em] text-faint sm:block">
            {site.location}
          </p>
        </div>

        <div className="mt-7 grid items-center gap-2 md:mt-4 md:grid-cols-[1fr_auto] md:gap-0">
          <div className="relative md:order-1">
            <h1 className="sr-only">
              Bogdan Ogrin — full-stack web developer building booking systems, dashboards and
              landing pages
            </h1>

            <div
              aria-hidden="true"
              className="display-xl hero-enter-2 text-center text-[clamp(4.2rem,18vw,16rem)] leading-[0.92] text-ink md:text-left"
            >
              <span className="block">Bogdan</span>
              <span className="block">Ogrin</span>
            </div>
          </div>

          <div className="relative z-10 order-first flex justify-center md:order-2 md:justify-end">
            <div className="relative hero-enter-3">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 scale-[1.16] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,42,0.42),rgba(255,106,42,0))] blur-2xl"
              />
              <picture>
                <source
                  media="(max-width: 640px)"
                  srcSet={asset("me-sm.webp")}
                  width="560"
                  height="560"
                />
                <img
                  src={asset("me.webp")}
                  alt="Portrait of Bogdan Ogrin"
                  width="1100"
                  height="1100"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square w-[clamp(220px,24vw,340px)] rounded-full object-cover shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] ring-1 ring-white/10 md:w-[clamp(240px,24vw,340px)]"
                />
              </picture>
            </div>
          </div>
        </div>

        <div className="mt-9 grid gap-10 border-t border-line pt-8 md:mt-10 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-14">
          <div className="hero-enter-3">
            <p className="max-w-[24ch] text-[1.45rem] font-medium leading-[1.28] tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              I build web apps that turn visitors into booked clients.
            </p>
            <p className="mt-4 max-w-[52ch] text-[0.98rem] leading-relaxed text-muted">
              Booking systems, dashboards and landing pages in React, Node and PostgreSQL. Fixed
              price, weekly previews, and the code handed over at the end.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-solid">
                View my work
                <span className="arrow-badge">
                  <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href={site.fiverr}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Hire me on Fiverr
                <ArrowUpRight size={15} className="text-faint" />
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-5 md:gap-8 md:justify-self-end md:text-right">
            {heroFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="text-[1.5rem] font-medium leading-none tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                  {fact.value}
                </dd>
                <dd className="mt-2 text-[0.72rem] leading-snug text-faint">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
