import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="section-pad scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <p className="section-label">Education</p>
          <h2 className="section-title">Academic foundation.</h2>
        </Reveal>

        <div className="mt-10 space-y-8 sm:mt-12">
          {profile.education.map((edu, index) => (
            <Reveal key={edu.degree} delay={index * 80}>
              <article className="grid gap-2 border-t border-[var(--line)] pt-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{edu.school}</p>
                  {edu.coursework.length > 0 && (
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
                      {edu.coursework.join(" · ")}
                    </p>
                  )}
                </div>
                <p className="text-xs font-medium tracking-wide text-[var(--accent)] tabular-nums uppercase">
                  {edu.date}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <p className="section-label">Leadership</p>
          <h2 className="section-title">Beyond the role.</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {profile.leadership.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <article
                className={`rounded-lg border p-5 ${
                  index === 0
                    ? "border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[var(--accent-soft)]"
                    : index === 1
                      ? "border-[color-mix(in_oklab,var(--warm)_22%,transparent)] bg-[var(--warm-soft)]"
                      : "border-[color-mix(in_oklab,var(--mint)_22%,transparent)] bg-[var(--mint-soft)]"
                }`}
              >
                <h3 className="text-base font-semibold tracking-tight text-[var(--ink)] sm:text-lg">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-xs font-semibold tracking-wide uppercase ${
                    index === 0
                      ? "text-[var(--accent-deep)]"
                      : index === 1
                        ? "text-[var(--warm)]"
                        : "text-[var(--mint)]"
                  }`}
                >
                  {item.org}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
