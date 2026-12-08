import { useState } from "react";
import { filters, projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Work() {
  const [active, setActive] = useState("all");
  const list = active === "all" ? projects : projects.filter((item) => item.category === active);

  return (
    <section id="work" className="wrap py-16 md:py-24">
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label">02 — Selected work</p>
          <h2 className="mt-5 max-w-[18ch] text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] tracking-[-0.03em]">
            Selected work that <span className="text-accent">ships</span>.
          </h2>
        </div>

        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const on = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActive(filter.id)}
                aria-pressed={on}
                className={`chip min-h-[38px] cursor-pointer px-3.5 transition-colors ${
                  on
                    ? "border-accent bg-accent text-accent-ink"
                    : "hover:border-ink/40 hover:text-ink"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2">
        {list.map((project, index) => (
          <div key={project.slug} className={index % 2 === 1 ? "md:mt-20" : undefined}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
