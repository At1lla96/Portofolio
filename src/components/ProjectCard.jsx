import { projectImage, projectSrcSet } from "../data/projects.js";
import { ArrowUpRight, GithubIcon } from "./ui/Icons.jsx";

export default function ProjectCard({ project }) {
  const title = (
    <>
      <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-accent">
        {project.categoryLabel}
      </span>
      <h3 className="mt-2 block text-[1.45rem] font-medium leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-white sm:text-[1.6rem]">
        {project.title}
      </h3>
    </>
  );

  return (
    <article className="group">
      <div className="relative">
        <div className="overflow-hidden rounded-[var(--radius-media)] border border-line bg-panel">
          <img
            src={projectImage(project.image)}
            srcSet={projectSrcSet(project.image)}
            sizes="(min-width: 768px) 46vw, 92vw"
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
            alt={project.imageAlt}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[700ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
          />
        </div>

        {project.secondary && (
          <div className="absolute -bottom-7 left-5 hidden w-[34%] overflow-hidden rounded-[10px] border border-line-strong bg-canvas shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] sm:block">
            <img
              src={projectImage(project.secondary, 720)}
              width="720"
              height="450"
              loading="lazy"
              decoding="async"
              alt={project.secondaryAlt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        )}
      </div>

      <div className="mt-6 sm:mt-8">
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noreferrer" className="block">
            {title}
          </a>
        ) : (
          <div>{title}</div>
        )}

        <p className="mt-3 max-w-[52ch] text-[0.95rem] leading-relaxed text-muted">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-2">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-faint">
              <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span className="text-muted">{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-5 text-[0.86rem]">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-2 font-medium"
            >
              <GithubIcon size={16} />
              Code
              <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="text-faint">Code on request</span>
          )}
          <span className="text-faint">{project.year}</span>
        </div>
      </div>
    </article>
  );
}
