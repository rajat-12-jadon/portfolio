import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { RevealSection } from "@/components/ui";

export function ContactSection() {
  return (
    <RevealSection
      id="contact"
      className="glass scroll-mt-28 rounded-2xl p-8 sm:p-10 lg:p-12"
      ariaLabel="Contact"
      delay={0.16}
    >
      <h2 className="text-2xl font-semibold sm:text-3xl">Contact</h2>
      <p className="mt-3 max-w-2xl text-muted">
        Open to internships, collaborations, and impactful software projects.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${PORTFOLIO_OWNER.email}`}
          className="glass rounded-xl p-5 transition-colors hover:text-[var(--accent)] sm:p-6"
        >
          <p className="text-sm font-medium uppercase tracking-wide text-muted">
            Email
          </p>
          <p className="mt-2 break-all text-base font-semibold sm:text-lg">
            {PORTFOLIO_OWNER.email}
          </p>
        </a>

        <a
          href={`tel:${PORTFOLIO_OWNER.phone}`}
          className="glass rounded-xl p-5 transition-colors hover:text-[var(--accent)] sm:p-6"
        >
          <p className="text-sm font-medium uppercase tracking-wide text-muted">
            Phone
          </p>
          <p className="mt-2 text-base font-semibold sm:text-lg">
            {PORTFOLIO_OWNER.phone}
          </p>
        </a>

        <a
          href={PORTFOLIO_OWNER.linkedin}
          target="_blank"
          rel="noreferrer"
          className="glass rounded-xl p-5 transition-colors hover:text-[var(--accent)] sm:p-6"
        >
          <p className="text-sm font-medium uppercase tracking-wide text-muted">
            LinkedIn
          </p>
          <p className="mt-2 break-all text-base font-semibold sm:text-lg">
            {PORTFOLIO_OWNER.linkedin}
          </p>
        </a>

        <a
          href={PORTFOLIO_OWNER.github}
          target="_blank"
          rel="noreferrer"
          className="glass rounded-xl p-5 transition-colors hover:text-[var(--accent)] sm:p-6"
        >
          <p className="text-sm font-medium uppercase tracking-wide text-muted">
            GitHub
          </p>
          <p className="mt-2 break-all text-base font-semibold sm:text-lg">
            {PORTFOLIO_OWNER.github}
          </p>
        </a>
      </div>
    </RevealSection>
  );
}
