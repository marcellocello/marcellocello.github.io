import { portfolioData } from "@/data/portfolio";

export function SkillsMarquee() {
  const { skillsMarquee } = portfolioData;

  return (
    <section
      aria-label="Capabilities marquee"
      className="relative w-full overflow-x-clip border-y border-[var(--line)]"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-6xl items-center px-5 py-4 md:px-8">
        <div className="marquee-viewport min-w-0 flex-1 overflow-hidden py-1">
          <div className="marquee-track items-center gap-7">
            <ul className="flex shrink-0 items-center gap-7 pr-7" role="list">
              {skillsMarquee.map((skill) => (
                <li
                  key={skill}
                  className="flex shrink-0 items-center gap-7 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--fg)]"
                >
                  <span>{skill}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                </li>
              ))}
            </ul>
            <ul
              className="marquee-duplicate flex shrink-0 items-center gap-7 pr-7"
              aria-hidden="true"
            >
              {skillsMarquee.map((skill) => (
                <li
                  key={`dup-${skill}`}
                  className="flex shrink-0 items-center gap-7 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--fg)]"
                >
                  <span>{skill}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
