import { processSteps } from "../data/process.js";

export default function Process() {
  return (
    <section id="process" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="label">04 — Process</p>
            <h2 className="mt-5 max-w-[18ch] text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] tracking-[-0.03em]">
              No surprises at the last day.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[0.98rem] leading-relaxed text-muted md:justify-self-end">
            Four steps, one preview link, one price. You always know what is being built this week
            and what it will cost.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.number} className="border-t border-line-strong pt-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[2.4rem] leading-none text-accent/85">
                  {step.number}
                </span>
                <span className="text-[0.68rem] uppercase tracking-[0.14em] text-faint">
                  {step.duration}
                </span>
              </div>
              <h3 className="mt-5 text-[1.05rem] font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
