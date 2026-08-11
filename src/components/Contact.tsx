import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="section-pad scroll-mt-20 pb-8">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="contact-panel">
            <p className="section-label">Contact</p>
            <h2 className="section-title max-w-2xl">
              Open to supply chain, planning, and operations roles.
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:mt-4">
              Based in Dallas. Authorized to work in the U.S. via OPT. Happy to
              talk about manufacturing, automotive, and operations planning.
            </p>

            <div className="mt-8 flex flex-col gap-8 border-t border-[var(--line)] pt-7 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                  Reach me
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="block text-lg font-semibold text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline sm:text-xl"
                >
                  {profile.email}
                </a>
                <a
                  href="tel:+14697562625"
                  className="block text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                >
                  {profile.phone}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  LinkedIn profile
                </a>
              </div>

              <a href={`mailto:${profile.email}`} className="btn-primary w-fit">
                Start a conversation
              </a>
            </div>
          </div>
        </Reveal>

        <footer className="mt-12 flex flex-col gap-3 border-t border-[var(--line)] py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.shortName}
          </p>
          <p>{profile.location}</p>
        </footer>
      </div>
    </section>
  );
}
