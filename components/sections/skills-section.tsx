import { SKILLS_CONTENT } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function SkillsSection() {
  return (
    <RevealSection
      id="skills"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Skills"
      delay={0.08}
    >
      <h2 className="text-2xl font-semibold sm:text-3xl">Skills</h2>
      <p className="mt-3 text-muted">
        A balanced toolkit across programming, core CS, web development, and
        machine learning utilities.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SKILLS_CONTENT.map((group) => (
          <article
            key={group.category}
            className="glass rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6"
          >
            <h3 className="text-lg font-semibold">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/40 bg-white/30 px-3 py-1 text-sm dark:border-white/15 dark:bg-white/5"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
