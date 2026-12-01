import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { certifications, education, profile } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="education-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & certifications"
          title={
            <span id="education-title">
              Academic foundation, <span className="text-gradient">cybersecurity training.</span>
            </span>
          }
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Degree */}
          <div className="reveal glass relative overflow-hidden rounded-3xl p-8 lg:col-span-5 lg:p-10">
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" aria-hidden="true" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400/25 to-cyan-500/10 text-emerald-300 ring-1 ring-white/10">
              <Icon name="file" size={21} />
            </span>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Degree</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-white">{education.degree}</h3>
            <p className="mt-2 text-sm text-slate-300">{education.institution}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">{education.year}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">{education.cgpa}</span>
            </div>
            <p className="mt-6 border-t border-white/5 pt-6 text-sm leading-relaxed text-slate-400">{education.note}</p>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <li
                  key={c.title}
                  className={`reveal group glass rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/25 ${
                    i === certifications.length - 1 && certifications.length % 2 === 1 ? "sm:col-span-2" : ""
                  }`}
                  style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                      <Icon name="shield" size={18} />
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                      {c.area}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold leading-snug text-white">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{c.issuer}</p>
                </li>
              ))}
            </ul>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-slate-200">
                  <Icon name="linkedin" size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">Full credentials on LinkedIn</span>
                  <span className="block text-xs text-slate-500">Certificate details and additional professional information</span>
                </span>
              </span>
              <Icon name="arrowUpRight" size={18} className="text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
