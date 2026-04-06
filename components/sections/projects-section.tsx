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
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
              >
                View Repository
              </a>
            ) : (
              <p className="mt-5 text-sm font-medium text-[var(--accent)]">
                This is the current project.
              </p>
            )}
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
