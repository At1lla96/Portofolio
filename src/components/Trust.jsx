import { trust } from "../data/process.js";

export default function Trust() {
  return (
    <section aria-label="How I work" className="wrap pb-4">
      <ul className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {trust.map((item, index) => (
          <li key={item.title} className="bg-panel p-6">
            <span className="font-display text-[0.95rem] text-accent">
              0{index + 1}
            </span>
            <h3 className="mt-3 text-[0.98rem] font-medium leading-snug text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
