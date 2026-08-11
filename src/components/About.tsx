import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 pb-6 pt-2 sm:pb-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="grid gap-6 border-t border-[var(--line)] pt-10 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] sm:gap-14 sm:pt-12">
            <div>
              <p className="section-label">Profile</p>
              <h2 className="section-title">Clarity in complex operations.</h2>
            </div>
            <div className="sm:pt-8">
              <p className="max-w-xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-[1.05rem]">
                {profile.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {profile.focus.map((item) => (
                  <span key={item} className="focus-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
