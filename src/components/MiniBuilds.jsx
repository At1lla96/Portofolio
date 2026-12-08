import { miniBuilds, projectImage, projectSrcSet } from "../data/projects.js";
import { site } from "../data/site.js";
import { ArrowUpRight } from "./ui/Icons.jsx";

export default function MiniBuilds() {
  return (
    <section aria-labelledby="mini-title" className="wrap pb-20 md:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-line pt-10">
        <div>
          <p className="label">Smaller builds</p>
          <h2
            id="mini-title"
            className="mt-4 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight tracking-[-0.025em]"
          >
            Front-end experiments, also live.
          </h2>
        </div>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="link-underline inline-flex items-center gap-2 text-[0.88rem] text-muted"
        >
          All repositories
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="mt-9 grid gap-6 sm:grid-cols-3">
        {miniBuilds.map((build) => (
          <a
            key={build.slug}
            href={build.repo}
            target="_blank"
            rel="noreferrer"
            className="group block"
          >
            <div className="overflow-hidden rounded-[12px] border border-line bg-panel">
              <img
                src={projectImage(build.image, 720)}
                srcSet={projectSrcSet(build.image)}
                sizes="(min-width: 640px) 30vw, 92vw"
                width="720"
                height="450"
                loading="lazy"
                decoding="async"
                alt={build.imageAlt}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
              />
            </div>
            <h3 className="mt-4 flex items-center gap-2 text-[1.02rem] font-medium text-ink">
              {build.title}
              <ArrowUpRight size={14} className="text-faint transition-colors group-hover:text-accent" />
            </h3>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">{build.summary}</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.7rem] uppercase tracking-[0.12em] text-faint">
              {build.stack.map((tech, index) => (
                <li key={tech} className="flex items-center gap-1.5">
                  {index > 0 && <span aria-hidden="true">·</span>}
                  {tech}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  );
}
