import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { aboutFacts, profile } from "../data/profile";

const lookingFor = [
  "An entry-level SOC or security operations role where I can learn from experienced analysts",
  "Work that involves log analysis, alert review, endpoint monitoring or email security",
  "A team that values documentation, clear reasoning and continuous technical development",
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="about-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow="Career objective"
              title={
                <span id="about-title">
                  Applying networking foundations to <span className="text-gradient">security monitoring.</span>
                </span>
              }
            />
            <div className="reveal mt-8 space-y-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              <p>
                I'm an entry-level cybersecurity candidate looking to apply my networking knowledge, security monitoring
                skills and practical development experience in a professional security environment.
              </p>
              <p>
                My interest is in the everyday work of a SOC: reviewing alerts, reading logs and network traffic,
                investigating endpoint behaviour and writing findings that someone else can follow. I also enjoy building
                tools, which is how I came to write an email investigation application and, more recently, SentinelWatch.
              </p>
              <p>
                I'm early in my career and I say so plainly. What I bring is a foundation I've built hands-on, a habit of
                checking claims against evidence, and a commitment to keep learning.
              </p>
            </div>

            <dl className="reveal mt-10 grid gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              {aboutFacts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">{f.label}</dt>
                  <dd className="mt-1.5 text-base font-medium text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="reveal lg:col-span-5 lg:pt-16" aria-labelledby="looking-title">
            <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true" />
              <h3 id="looking-title" className="relative text-xl font-semibold text-white">
                What I'm looking for
              </h3>
              <ul className="relative mt-6 space-y-5">
                {lookingFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-emerald-300">
                      <Icon name="check" size={13} strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="relative mt-8 border-t border-white/10 pt-6">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  {profile.email}
                  <Icon name="arrowUpRight" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
