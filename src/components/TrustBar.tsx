import { useEffect, useRef, useState } from "react";
import { stats, toolStack } from "../data/profile";
import { useCountUp } from "../hooks/useEffects";

function StatItem({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, 1600, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal text-center" style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      <p className="text-gradient text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </div>
  );
}

export default function TrustBar() {
  const tools = [...toolStack, ...toolStack];
  return (
    <section aria-label="Tools and proof points" className="relative border-y border-white/5 bg-white/[0.015] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="reveal text-center text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
          Tools and platforms I use in my labs and projects
        </p>

        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="animate-marquee flex w-max gap-4" aria-hidden="true">
            {tools.map((tool, i) => (
              <li
                key={`${tool}-${i}`}
                className="glass flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {stats.map((s, i) => (
            <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
