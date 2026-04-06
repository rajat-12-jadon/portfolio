import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function HeroSection() {
  return (
    <RevealSection
      id="hero"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Hero"
    >
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Third-Year B.Tech CSE (AIML)
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {PORTFOLIO_OWNER.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {PORTFOLIO_OWNER.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
            >
              View GitHub
            </a>
            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-full px-5 py-2 text-sm font-semibold transition-colors hover:text-[var(--accent)]"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <div className="glass rounded-xl p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Contact</h2>
          <div className="mt-4 space-y-3 text-sm sm:text-base">
            <p>
              <span className="font-medium">Phone:</span> {PORTFOLIO_OWNER.phone}
            </p>
            <p className="break-all">
              <span className="font-medium">Email:</span> {PORTFOLIO_OWNER.email}
            </p>
            <p>
              <span className="font-medium">Focus:</span> DSA, OOPs, STL
            </p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
