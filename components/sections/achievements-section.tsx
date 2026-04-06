import { ACHIEVEMENTS_CONTENT } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function AchievementsSection() {
  return (
    <RevealSection
      id="achievements"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Achievements"
      delay={0.14}
    >
      <h2 className="text-2xl font-semibold sm:text-3xl">Achievements</h2>
      <p className="mt-3 text-muted">
        Competitive programming and problem-solving milestones across platforms.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS_CONTENT.map((item) => (
          <article
            key={item.label}
            className="glass rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <p className="text-2xl font-bold text-[var(--accent)]">{item.value}</p>
            <p className="mt-2 text-sm text-muted sm:text-base">{item.label}</p>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
