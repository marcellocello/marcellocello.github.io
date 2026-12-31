import { portfolioData } from "@/data/portfolio";

export function CoreExpertise() {
  const items = portfolioData.coreExpertise;

  return (
    <section id="expertise" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="font-display text-4xl font-bold leading-[1.08] text-[var(--fg)] sm:text-5xl">
            Core expertise
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
            Four working disciplines across the delivery lifecycle.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="card-surface spot-card flex flex-col rounded-3xl p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-bold leading-snug text-[var(--fg)] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
