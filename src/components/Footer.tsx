import Icon from "./Icon";
import { navLinks, profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600">
                <Icon name="shield" size={18} className="text-white" strokeWidth={2.2} />
              </span>
              <span className="text-sm font-semibold tracking-[0.2em] text-white">{profile.name}</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {profile.role}. Building detection, investigation and response skills through hands-on labs and tools.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: profile.github, icon: "github" as const, label: "GitHub" },
                { href: profile.linkedin, icon: "linkedin" as const, label: "LinkedIn" },
                { href: `mailto:${profile.email}`, icon: "mailOpen" as const, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="nav-link-underline text-sm text-slate-400 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Get in touch</h2>
            <a href={`mailto:${profile.email}`} className="mt-5 block text-sm text-slate-300 transition-colors hover:text-cyan-300">
              {profile.email}
            </a>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30"
            >
              Start a conversation
              <Icon name="arrowRight" size={14} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/5 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Built for clarity, speed and trust.
          </p>
        </div>
      </div>
    </footer>
  );
}
