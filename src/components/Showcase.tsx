import type { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { projects, profile, vlanSegments, type ProjectStatus } from "../data/profile";

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  "Active development": "bg-sky-400/10 text-sky-300 border-sky-400/20",
  "Ongoing learning": "bg-amber-400/10 text-amber-300 border-amber-400/20",
};

/* ---------- Diagram 1: SOC Home Lab (conceptual architecture) ---------- */
function LabDiagram() {
  const node = (title: string, lines: string[], accent: string, tag?: string) => (
    <div className={`rounded-2xl border ${accent} bg-ink/70 p-4`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-white">{title}</p>
        {tag && <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">{tag}</span>}
      </div>
      <ul className="mt-2 space-y-1 text-xs text-slate-400">
        {lines.map((l) => (
          <li key={l}>• {l}</li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="p-4 sm:p-6">
      <div className="rounded-2xl border border-dashed border-white/15 p-4 sm:p-5">
        <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
          <Icon name="server" size={14} /> VMware host · isolated lab network
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {node("Windows VM", ["Windows Event Viewer", "Sysmon telemetry", "Monitored endpoint"], "border-cyan-400/25")}
          {node("Linux VM", ["Kali Linux / Ubuntu", "Wireshark captures", "Analysis workstation"], "border-indigo-400/25")}
        </div>
        <div className="my-4 flex flex-col items-center gap-1 text-[11px] text-slate-500" aria-hidden="true">
          <span className="h-6 w-px animate-flow bg-gradient-to-b from-cyan-400/70 to-emerald-400/70" />
          <span className="font-mono">event & Sysmon telemetry</span>
        </div>
        {node("SIEM server", ["Splunk for searching and correlating events", "Being learned, not yet an area of expertise"], "border-emerald-400/25", "Splunk · learning")}
      </div>
      <p className="mt-4 text-xs text-slate-500">Conceptual architecture of the lab as I use it. Not a production environment.</p>
    </div>
  );
}

/* ---------- Diagram 2: SentinelWatch architecture ---------- */
function SentinelDiagram() {
  const box = (title: string, lines: string[], ring: string) => (
    <div className={`flex-1 rounded-2xl border ${ring} bg-ink/70 p-4`}>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-400">
        {lines.map((l) => (
          <li key={l}>• {l}</li>
        ))}
      </ul>
    </div>
  );
  const arrow = (label: string) => (
    <div className="flex items-center justify-center gap-2 py-2 md:flex-col md:py-0 md:px-1" aria-hidden="true">
      <svg width="48" height="20" viewBox="0 0 48 20" className="rotate-90 md:rotate-0">
        <line x1="2" y1="10" x2="40" y2="10" stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="1.5" className="animate-flow" />
        <polyline points="36,5 44,10 36,15" fill="none" stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="1.5" />
      </svg>
      <span className="max-w-[90px] text-center font-mono text-[9px] leading-tight text-slate-500 md:max-w-none">{label}</span>
    </div>
  );
  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-stretch">
        {box("Windows agent", ["Process telemetry", "Service state & config", "Startup inventory", "Event log collection"], "border-cyan-400/25")}
        {arrow("HTTPS + token")}
        {box("FastAPI backend", ["Detection rule evaluation", "Alerts & evidence storage", "RBAC, audit log, TOTP MFA", "SQLAlchemy · SQLite"], "border-indigo-400/25")}
        {arrow("HTTPS / SSE")}
        {box("React + TS dashboard", ["Alert triage workflow", "Process & service explorer", "Detection rule manager", "Audit log viewer"], "border-emerald-400/25")}
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-dashed border-white/15 p-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-400/10 text-violet-300">
          <Icon name="zap" size={15} />
        </span>
        <p className="text-xs leading-relaxed text-slate-400">
          <span className="font-medium text-slate-200">Optional local AI investigation (Ollama):</span> advisory and read-only.
          It correlates alert evidence with telemetry from the same endpoint, and analysts decide any action.
        </p>
      </div>
    </div>
  );
}

/* ---------- Diagram 3: Email header analysis pipeline ---------- */
function EmailPipeline() {
  const steps = [
    { t: "Parse headers", d: "From, To, Reply-To, Return-Path, Message-ID, Received" },
    { t: "Authentication", d: "SPF, DKIM and DMARC results" },
    { t: "Alignment", d: "Do the authenticated domains match the visible sender?" },
    { t: "Relay path", d: "Reconstruct hops from Received headers" },
    { t: "Risk score", d: "Combine sender and authentication indicators" },
  ];
  return (
    <div className="p-4 sm:p-6">
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li
            key={s.t}
            className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:border-cyan-400/25 hover:bg-white/[0.05]"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-400/10 font-mono text-xs text-cyan-300 transition-transform duration-300 group-hover:scale-110">
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{s.t}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <Icon name="check" size={14} className="text-emerald-400" /> Validated against synthetic phishing, impersonation and authentication-failure scenarios
      </p>
    </div>
  );
}

/* ---------- Diagram 4: Enterprise VLAN simulation ---------- */
function VlanDiagram() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Icon name="network" size={15} className="text-indigo-300" /> Edge router · 802.1Q trunk
        </div>
        <span className="font-mono text-[10px] text-slate-500">CORE-SW</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {vlanSegments.map((v, i) => (
          <div
            key={v.id}
            className="group rounded-2xl border border-white/5 bg-white/[0.03] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/30"
            style={{ animation: `type-in 0.6s ease ${i * 90}ms both` }}
          >
            <p className="font-mono text-[10px] text-indigo-300">VLAN {v.id}</p>
            <p className="mt-1 text-sm font-semibold text-white">{v.name}</p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-500">{v.net}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border border-dashed border-white/15 p-3.5 text-xs text-slate-400">
        <span className="font-mono text-slate-300">VLAN 999</span> · unused / blackhole / native, kept separate from user traffic
      </div>
    </div>
  );
}

const diagrams: Record<string, () => ReactNode> = {
  "soc-home-lab": () => <LabDiagram />,
  sentinelwatch: () => <SentinelDiagram />,
  "email-header": () => <EmailPipeline />,
  "cisco-labs": () => <VlanDiagram />,
};

function ProjectBlock({ project, reverse, index }: { project: (typeof projects)[number]; reverse: boolean; index: number }) {
  return (
    <article id={project.id} className="scroll-mt-28 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
      <div className={`reveal lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-cyan-300">{project.index}</span>
          <span className="h-px w-8 bg-gradient-to-r from-cyan-400/60 to-transparent" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">{project.kind}</span>
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[project.status]}`}>{project.status}</span>
        </div>
        <h3 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">{project.title}</h3>
        <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400">{project.summary}</p>

        <ul className="mt-7 space-y-3.5">
          {project.highlights.map((h, i) => (
            <li key={h} className="reveal flex items-start gap-3 text-sm leading-relaxed text-slate-300" style={{ "--reveal-delay": `${i * 90 + 120}ms` } as CSSProperties}>
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-400/10 text-cyan-300">
                <Icon name="check" size={12} strokeWidth={2.6} />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-200">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-semibold text-white">
              <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-cyan-300 group-hover:text-cyan-200">
                View repository on GitHub
              </span>
              <Icon name="arrowUpRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <span className="text-sm text-slate-500">
              {project.id === "email-header"
                ? "No public repository. Walkthrough available on request."
                : "Private lab environment. Walkthrough available on request."}
            </span>
          )}
        </div>
      </div>

      <div className={`reveal lg:col-span-7 ${reverse ? "lg:order-1" : ""}`} style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}>
        <div className="group relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-500/15 via-indigo-500/10 to-transparent opacity-60 blur-2xl transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
          <div className="glass spotlight overflow-hidden rounded-3xl">
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 truncate font-mono text-[11px] text-slate-500">{project.id}</span>
            </div>
            {diagrams[project.id]?.()}
          </div>
        </div>

        {project.id === "sentinelwatch" && (
          <div className="mt-4 rounded-2xl border border-sky-400/20 bg-sky-400/5 p-4 text-xs leading-relaxed text-slate-400">
            <span className="font-semibold text-sky-300">Development status: </span>
            the agent, backend, dashboard and installer are implemented. Runtime and production acceptance checks are still in
            progress, and the platform has not been validated across multiple endpoints.
          </div>
        )}
      </div>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="projects-title">
      <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured projects"
          title={
            <span id="projects-title">
              Four projects, <span className="text-gradient">one progression.</span>
            </span>
          }
          description="Each project answers a question I had while learning: how networks are built, how endpoints behave, how suspicious email is identified, and how a monitoring platform should present evidence. Status is stated for every project."
        />

        <div className="mt-20 space-y-28 lg:space-y-36">
          {projects.map((p, i) => (
            <ProjectBlock key={p.id} project={p} reverse={i % 2 === 1} index={i} />
          ))}
        </div>

        <div className="reveal glass mt-24 flex flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-base font-semibold text-white">Review the code</p>
            <p className="mt-1 text-sm text-slate-400">Public repositories and my GitHub profile.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-white/25">
              <Icon name="github" size={17} /> GitHub profile
            </a>
            <a href={profile.sentinelwatchRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-white/25">
              SentinelWatch
            </a>
            <a href={profile.ciscoRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-white/25">
              Cisco Labs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
