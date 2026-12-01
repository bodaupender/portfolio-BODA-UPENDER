import SectionHeader from "./SectionHeader";
import { journey } from "../data/profile";

export default function Journey() {
  return (
    <section id="journey" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32" aria-labelledby="journey-title">
      <div className="pointer-events-none absolute left-0 top-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[130px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Cybersecurity journey"
          title={
            <span id="journey-title">
              How I got here, <span className="text-gradient">step by step.</span>
            </span>
          }
          description="Each stage built on the one before it: from how networks are designed, to how they are defended, to how I investigate what happens on them. The phases show how my skills developed, not calendar dates."
        />

        <ol className="relative mx-auto mt-20 max-w-4xl">
          <span
            className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-emerald-400/30 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {journey.map((step, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={step.phase}
                className={`reveal relative mb-12 pl-16 last:mb-0 md:mb-14 md:w-1/2 md:pl-0 ${
                  right ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"
                }`}
                style={{ "--reveal-delay": `${(i % 2) * 120}ms` } as React.CSSProperties}
              >
                <span
                  className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/30 bg-ink font-mono text-xs text-cyan-300 shadow-lg shadow-cyan-500/10 md:top-0 ${
                    right ? "md:-left-5" : "md:-right-5 md:left-auto"
                  }`}
                  aria-hidden="true"
                >
                  {step.phase}
                </span>
                <div className="glass group rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/25 sm:p-7">
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.description}</p>
                  <ul className={`mt-5 flex flex-wrap gap-2 ${right ? "" : "md:justify-end"}`}>
                    {step.tags.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-400">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
