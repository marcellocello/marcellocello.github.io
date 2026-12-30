import { MagneticButton } from "@/components/ui/MagneticButton";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile, contact, copyrightYear } = portfolioData;

  return (
    <footer id="contact" className="relative text-[var(--fg)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="card-surface spot-card reveal relative rounded-[2rem] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full opacity-70 blur-3xl"
            style={{
              background: "radial-gradient(circle, var(--aura-blue), transparent 70%)",
            }}
          />
          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
                Let&apos;s discuss a system, team, or deployment.
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-6 py-3 text-base font-semibold"
                >
                  Chat on WhatsApp
                </MagneticButton>

                <a
                  href={`mailto:${contact.email}`}
                  className="pressable btn-ghost inline-flex min-h-[48px] items-center px-5 py-3 text-base font-semibold"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5 lg:border-l lg:border-[var(--line)] lg:pl-8">
              <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                Direct channels
              </h3>
              <ul
                className="soft-card mt-4 divide-y divide-[var(--line)] px-4 text-base"
                role="list"
              >
                <li>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between gap-3 py-2"
                  >
                    <span className="font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                      LinkedIn
                    </span>
                    <span className="break-all text-right text-[var(--accent)] group-hover:underline">
                      {contact.linkedinLabel}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between gap-3 py-2"
                  >
                    <span className="font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                      GitHub
                    </span>
                    <span className="break-all text-right text-[var(--accent)] group-hover:underline">
                      {contact.githubLabel}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
          <p>
            &copy; {copyrightYear} {profile.name}
          </p>
          <a
            href={profile.cvPath}
            download={profile.cvFilename}
            className="inline-flex min-h-[44px] items-center font-semibold text-[var(--fg)] hover:text-[var(--accent)] hover:underline"
          >
            Download CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
