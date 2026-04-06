import { ABOUT_CONTENT } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function AboutSection() {
  return (
    <RevealSection
      id="about"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="About"
      delay={0.05}
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">About</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {ABOUT_CONTENT.intro}
          </p>
        </div>

        <div className="glass rounded-xl p-5 sm:p-6">
          <h3 className="text-lg font-semibold">Education</h3>
          <div className="mt-4 space-y-4">
            {ABOUT_CONTENT.education.map((item) => (
              <article key={`${item.degree}-${item.year}`}>
                <p className="font-medium">{item.degree}</p>
                <p className="text-sm text-muted">{item.institute}</p>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {item.year}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
