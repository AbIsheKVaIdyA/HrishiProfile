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

        <div className="mt-10 grid gap-10 border-t border-[var(--line)] pt-10 sm:mt-12 sm:grid-cols-3 sm:gap-12 sm:pt-12">
          {groups.map(([group, items], index) => (
            <Reveal key={group} delay={index * 90}>
              <div>
                <h3 className="text-[0.7rem] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                  {group}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="border-b border-[var(--line)] pb-2.5 text-[0.95rem] text-[var(--ink-soft)]"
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
