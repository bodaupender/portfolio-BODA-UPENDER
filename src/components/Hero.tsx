import { useState, type MouseEvent } from "react";
import Icon from "./Icon";
import { profile } from "../data/profile";

const commandLines: { text: React.ReactNode; delay: number }[] = [
  {
    delay: 300,
    text: (
      <>
        <span className="text-emerald-400">$</span> sysmon64.exe -i sysmonconfig.xml{" "}
        <span className="text-slate-600"># endpoint telemetry</span>
      </>
    ),
  },
  {
    delay: 1000,
    text: (
      <>
        <span className="text-emerald-400">$</span> Get-WinEvent -LogName Security -MaxEvents 50{" "}
        <span className="text-slate-600"># review security events</span>
      </>
    ),
  },
  {
    delay: 1700,
    text: (
      <>
        <span className="text-emerald-400">$</span> index=wineventlog EventCode=4625 | stats count by src_ip{" "}
        <span className="text-slate-600"># Splunk, learning</span>
      </>
    ),
  },
  {
    delay: 2400,
    text: (
      <>
        <span className="text-emerald-400">$</span> wireshark capture.pcapng{" "}
        <span className="text-slate-600"># network traffic review</span>
      </>
    ),
  },
  {
    delay: 3100,
    text: (
      <>
        <span className="text-emerald-400">$</span> python -m sentinelwatch_backend{" "}
        <span className="text-slate-600"># FastAPI, in development</span>
      </>
    ),
  },
];

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 });
  };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-32 lg:pt-44"
      aria-labelledby="hero-title"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 grid-bg opacity-70" aria-hidden="true" />
      <div className="animate-drift absolute -top-40 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" aria-hidden="true" />
      <div className="animate-drift absolute top-20 -left-24 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-[120px] [animation-delay:-6s]" aria-hidden="true" />
      <div className="animate-drift absolute top-40 -right-24 -z-10 h-[380px] w-[380px] rounded-full bg-emerald-500/15 blur-[120px] [animation-delay:-11s]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <div className="animate-fade-up [animation-delay:100ms]">
            <a
              href={`mailto:${profile.email}?subject=Entry-level%20cybersecurity%20opportunity`}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-sm text-slate-300 backdrop-blur transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
              <Icon name="arrowRight" size={14} className="text-slate-500 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <p className="animate-fade-up mt-7 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/90 [animation-delay:180ms]">
            {profile.name} · {profile.role}
          </p>

          <h1
            id="hero-title"
            className="animate-fade-up mt-4 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white [animation-delay:250ms] sm:text-6xl lg:text-7xl"
          >
            From network foundations to{" "}
            <span className="text-gradient animate-gradient-x">SOC-ready investigation skills.</span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400 [animation-delay:380ms] sm:text-xl">
            I'm a 2026 B.Tech graduate in Metallurgical and Materials Engineering, building my career in Blue Team
            security. I work on network security, Windows endpoint telemetry, log analysis, email security and
            security automation, and I document everything in hands-on labs and projects I've built myself.
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-4 [animation-delay:520px] sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="btn-shine group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-7 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40"
            >
              Explore my projects
              <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${profile.email}?subject=Entry-level%20cybersecurity%20opportunity`}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Icon name="mailOpen" size={18} className="text-cyan-300" />
              Email me
            </a>
          </div>

          <dl className="animate-fade-up mt-14 grid max-w-md grid-cols-2 gap-6 border-t border-white/10 pt-8 [animation-delay:660ms]">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">Based in</dt>
              <dd className="mt-1.5 text-base font-medium text-white">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">Focus</dt>
              <dd className="mt-1.5 text-base font-medium text-white">Blue Team & SOC operations</dd>
            </div>
          </dl>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6" style={{ perspective: "1200px" }}>
          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="animate-fade-up relative mx-auto max-w-xl transition-transform duration-500 ease-out [animation-delay:400ms]"
            style={{ transform: `rotateX(${-tilt.y * 6}deg) rotateY(${tilt.x * 8}deg)`, transformStyle: "preserve-3d" }}
          >
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-500/30 via-indigo-500/20 to-emerald-500/20 blur-3xl" aria-hidden="true" />

            <div className="glass overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-300/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-500">analyst@soc-home-lab</span>
                <span className="w-10" aria-hidden="true" />
              </div>

              <div className="relative min-h-[300px] p-6 font-mono text-[12.5px] leading-7 sm:text-sm">
                <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-400/10 to-transparent" aria-hidden="true" />
                {commandLines.map((line, i) => (
                  <p key={i} className="break-words text-slate-300 opacity-0" style={{ animation: `type-in 0.5s ease ${line.delay}ms forwards` }}>
                    {line.text}
                  </p>
                ))}
                <p className="mt-1 text-slate-300 opacity-0" style={{ animation: "type-in 0.5s ease 3800ms forwards" }}>
                  <span className="text-emerald-400">$</span>{" "}
                  <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-cyan-300" />
                </p>
              </div>
              <p className="border-t border-white/5 px-5 py-3 text-xs text-slate-500">
                Illustrative command workflow from my practice environment. Commands only, not incident results.
              </p>
            </div>

            <div className="glass animate-float absolute -left-4 top-10 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex" style={{ transform: "translateZ(40px)" }}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-500/15 text-amber-300">
                <Icon name="layers" size={18} />
              </span>
              <div className="leading-tight">
                <p className="text-xs text-slate-400">Currently learning</p>
                <p className="text-sm font-semibold text-white">Splunk SIEM</p>
              </div>
            </div>

            <div className="glass animate-float absolute -right-3 bottom-8 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex [animation-delay:-3s]" style={{ transform: "translateZ(50px)" }}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Icon name="check" size={18} strokeWidth={2.4} />
              </span>
              <div className="leading-tight">
                <p className="text-xs text-slate-400">Built & tested</p>
                <p className="text-sm font-semibold text-white">Email header tool</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
