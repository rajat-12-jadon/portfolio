import { EXPERIENCE_CONTENT } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function ExperienceSection() {
  return (
    <RevealSection
      id="experience"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Experience"
      delay={0.1}
    >
      <h2 className="text-2xl font-semibold sm:text-3xl">Experience</h2>
      <div className="mt-6 glass rounded-xl p-5 sm:p-6">
        <p className="text-lg font-semibold">{EXPERIENCE_CONTENT.title}</p>
        <p className="mt-1 text-sm font-medium text-[var(--accent)] sm:text-base">
          {EXPERIENCE_CONTENT.organization}
        </p>
        <ul className="mt-4 space-y-2 text-muted">
          {EXPERIENCE_CONTENT.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span aria-hidden="true">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}
