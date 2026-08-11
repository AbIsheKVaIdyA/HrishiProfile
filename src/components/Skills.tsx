import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Skills() {
  const groups = Object.entries(profile.skills);

  return (
    <section id="skills" className="section-pad scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <p className="section-label">Skills</p>
          <h2 className="section-title">How I work.</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {groups.map(([group, items], index) => (
            <Reveal key={group} delay={index * 90}>
              <div
                className={`h-full rounded-lg border p-5 sm:p-6 ${
                  index === 0
                    ? "border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[var(--accent-soft)]"
                    : index === 1
                      ? "border-[color-mix(in_oklab,var(--warm)_22%,transparent)] bg-[var(--warm-soft)]"
                      : "border-[color-mix(in_oklab,var(--mint)_22%,transparent)] bg-[var(--mint-soft)]"
                }`}
              >
                <h3
                  className={`text-[0.7rem] font-semibold tracking-[0.18em] uppercase ${
                    index === 0
                      ? "text-[var(--accent-deep)]"
                      : index === 1
                        ? "text-[var(--warm)]"
                        : "text-[var(--mint)]"
                  }`}
                >
                  {group}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="border-b border-[color-mix(in_oklab,var(--ink)_10%,transparent)] pb-2.5 text-[0.95rem] text-[var(--ink-soft)] last:border-b-0 last:pb-0"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
