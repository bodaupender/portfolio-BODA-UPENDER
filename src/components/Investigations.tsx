import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { investigationStatus, investigations, approach } from "../data/profile";

export default function Investigations() {
  return (
    <section id="investigations" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32" aria-labelledby="investigations-title">
      <div className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[130px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Investigation experience"
          title={
            <span id="investigations-title">
              Investigations I've worked through, <span className="text-gradient">and what's still in progress.</span>
            </span>
          }
          description="These are hands-on learning and project-based investigations, not commercial incident-response engagements. The status tag is there so you can see exactly what is finished, what is being verified and what I'm still learning."
        />

        {/* Status legend */}
        <ul className="reveal mt-12 flex flex-wrap justify-center gap-2.5" aria-label="Investigation status legend">
          {Object.entries(investigationStatus).map(([label, tone]) => (
            <li key={label} className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${tone}`}>
              {label}
            </li>
          ))}
        </ul>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {investigations.map((item, i) => (
            <li
              key={item.title}
              className="reveal group glass relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/25 sm:p-7"
              style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${investigationStatus[item.status]}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {item.tools.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400">
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4 text-xs text-slate-500">
                <Icon name="layers" size={13} className="text-cyan-300/80" />
                Connected to: <span className="text-slate-300">{item.connection}</span>
              </p>
            </li>
          ))}
        </ul>

        {/* Method */}
        <div className="mt-24">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">How I structure an investigation</h3>
            <p className="mt-4 text-slate-400">The same loop, whether I'm reading an email header or a Windows event log.</p>
          </div>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
            <span className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-transparent md:left-0 md:right-0 md:top-6 md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r" aria-hidden="true" />
            {approach.map((step, i) => (
              <li
                key={step.title}
                className="reveal relative pl-16 md:pl-0 md:pt-16 md:text-center"
                style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
              >
                <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-2xl border border-cyan-400/30 bg-ink font-mono text-sm text-cyan-300 shadow-lg shadow-cyan-500/10 md:left-1/2 md:top-0 md:-translate-x-1/2">
                  0{i + 1}
                </span>
                <h4 className="text-lg font-semibold text-white">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 md:mx-auto md:max-w-[15rem]">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
