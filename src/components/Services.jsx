import { serviceNotes, services } from "../data/services.js";
import { site } from "../data/site.js";
import { ArrowUpRight, Check } from "./ui/Icons.jsx";

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="label">03 — Services</p>
            <h2 className="mt-5 max-w-[20ch] text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] tracking-[-0.03em]">
              What I build, and what it costs.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[0.98rem] leading-relaxed text-muted md:justify-self-end">
            Three shapes cover most requests. If yours is not one of them, describe it and you get
            a number anyway — usually the same day.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className={`flex flex-col rounded-[var(--radius-card)] border p-6 transition-colors sm:p-7 ${
                service.highlight
                  ? "border-accent/45 bg-panel-hi"
                  : "border-line bg-panel hover:border-line-strong"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[1.12rem] font-medium tracking-[-0.01em] text-ink">
                  {service.name}
                </h3>
                <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.14em] text-faint">
                  {service.timeline}
                </span>
              </div>

              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-[2.7rem] leading-none tracking-[-0.01em] text-ink">
                  {service.price}
                </span>
                <span className="text-[0.76rem] uppercase tracking-[0.12em] text-faint">
                  starting
                </span>
              </p>

              <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{service.bestFor}</p>

              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                    <Check size={15} className="mt-[0.2rem] shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={site.fiverr}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto inline-flex items-center gap-2 pt-7 text-[0.9rem] font-medium transition-colors ${
                  service.highlight ? "text-accent hover:text-accent-hi" : "text-ink hover:text-accent"
                }`}
              >
                Start with this
                <ArrowUpRight size={14} />
              </a>
            </article>
          ))}
        </div>

        <ul className="mt-8 grid gap-3 text-[0.82rem] leading-relaxed text-faint sm:grid-cols-3">
          {serviceNotes.map((note) => (
            <li key={note} className="border-l border-line pl-3">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
