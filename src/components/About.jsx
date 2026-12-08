import { stack } from "../data/site.js";

export default function About() {
  return (
    <section id="about" className="wrap py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <p className="label">01 — About</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.04] tracking-[-0.03em]">
            I build the parts clients actually use.
          </h2>
        </div>

        <div className="space-y-5 text-[1.02rem] leading-relaxed text-muted md:text-[1.08rem]">
          <p>
            I am Bogdan, a full-stack developer based in Romania. Most of what I build is a form,
            a database and a panel behind it — the unglamorous part that decides whether a website
            earns money or just exists.
          </p>
          <p>
            I work in React and Node with PostgreSQL, quote a fixed price before the first line of
            code, and test on a real phone before calling anything done. Every project below is
            code you can open, not a mockup.
          </p>

          <ul className="flex flex-wrap gap-2 pt-3">
            {stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>

          <p className="pt-2 text-[0.85rem] text-faint">
            Working remotely with clients across the EU and US time zones. English C1.
          </p>
        </div>
      </div>
    </section>
  );
}
