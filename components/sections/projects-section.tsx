import { PROJECTS_CONTENT } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function ProjectsSection() {
  return (
    <RevealSection
      id="projects"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Projects"
      delay={0.12}
    >
      <h2 className="text-2xl font-semibold sm:text-3xl">Projects</h2>
      <p className="mt-3 text-muted">
        Selected work showcasing machine learning and modern web development.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {PROJECTS_CONTENT.map((project) => (
          <article
            key={project.title}
            className="glass rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6"
          >
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
                >
                  View Repository
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-[var(--accent)]"
                >
                  Live Demo
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
