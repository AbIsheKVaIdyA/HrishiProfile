import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="section-pad scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Work that moved the needle.</h2>
        </Reveal>

        <div className="mt-10 space-y-14 sm:mt-12 sm:space-y-16">
          {profile.experience.map((job, index) => (
            <Reveal key={`${job.role}-${job.dates}`} delay={index * 80}>
              <article>
                <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {job.company}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs font-medium tracking-wide text-[var(--muted)] tabular-nums uppercase">
                    {job.dates}
                  </p>
                </div>

                {job.metrics.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-6 border-b border-[var(--line)] pb-6 sm:grid-cols-3 sm:gap-8">
                    {job.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--accent)] sm:text-[2.5rem]">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="mt-6 space-y-3.5">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative max-w-3xl pl-4 text-[0.95rem] leading-relaxed text-[var(--ink-soft)] before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--accent)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
