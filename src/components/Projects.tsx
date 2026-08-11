import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="section-band section-pad scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <p className="section-label">Projects & simulations</p>
          <h2 className="section-title">Applied practice.</h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)] sm:mt-12">
          {profile.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 60}>
              <article className="grid gap-3 py-7 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] sm:gap-12 sm:py-8">
                <div>
                  <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                    {project.type}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                    {project.title}
                  </h3>
                </div>
                <p className="max-w-xl self-center text-[0.95rem] leading-relaxed text-[var(--muted)]">
                  {project.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
