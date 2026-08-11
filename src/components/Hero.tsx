import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28"
    >
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8">
        <p className="hero-enter hero-enter-1 mb-4 text-[0.7rem] font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
          {profile.location} · OPT authorized
        </p>

        <h1 className="hero-enter hero-enter-2 max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3rem,9vw,5.75rem)] leading-[0.92] tracking-[-0.03em] text-[var(--ink)]">
          {profile.shortName}
        </h1>

        <p className="hero-enter hero-enter-3 mt-5 max-w-lg text-base leading-relaxed text-[var(--ink-soft)] sm:mt-6 sm:text-lg">
          {profile.headline}
        </p>

        <div className="hero-enter hero-enter-4 mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Get in touch
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
