import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="experience-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional experience"
          title={
            <span id="experience-title">
              Internship experience, <span className="text-gradient">described as it happened.</span>
            </span>
          }
          description="Both roles were internships. The responsibilities below are limited to work I actually carried out."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {experience.map((job, i) => (
            <article
              key={job.org}
              className="reveal glass group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 sm:p-9"
              style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl transition-colors duration-700 group-hover:bg-cyan-400/15" aria-hidden="true" />
              <div className="relative flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/25 to-indigo-500/10 text-cyan-300 ring-1 ring-white/10">
                  <Icon name="briefcase" size={21} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300/80">Internship</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{job.role}</h3>
                  <p className="mt-1 text-sm text-slate-300">{job.org}</p>
                  <p className="mt-1 text-xs text-slate-500">{job.focus}</p>
                </div>
              </div>

              <ul className="relative mt-7 space-y-3.5 border-t border-white/5 pt-7">
                {job.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-slate-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-sm text-slate-500">
          Employment dates and references are available on request.
        </p>
      </div>
    </section>
  );
}
