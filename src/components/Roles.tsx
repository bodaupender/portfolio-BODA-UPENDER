import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { profile, targetRoles } from "../data/profile";

export default function Roles() {
  return (
    <section id="roles" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="roles-title">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[160px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Roles I'm targeting"
          title={
            <span id="roles-title">
              Entry-level security roles, <span className="text-gradient">where I can keep growing.</span>
            </span>
          }
          description="I'm applying across fresher-level security positions. If your team is hiring for one of these, I'd like to hear from you."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {targetRoles.map((role, i) => (
            <li key={role.title} className="reveal" style={{ "--reveal-delay": `${(i % 3) * 110}ms` } as React.CSSProperties}>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                className="group glass flex h-full flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-400/30 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300 transition-all duration-500 group-hover:scale-110 group-hover:bg-cyan-400/20">
                  <Icon name={role.icon} size={20} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-white">{role.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">{role.focus}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                  Get in touch about this role
                  <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
