import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { skillCategories, skillLevels, type SkillLevel } from "../data/profile";

const accents = [
  "from-cyan-400/25 to-sky-500/5 text-cyan-300",
  "from-indigo-400/25 to-violet-500/5 text-indigo-300",
  "from-emerald-400/25 to-teal-500/5 text-emerald-300",
  "from-rose-400/20 to-orange-500/5 text-rose-300",
  "from-sky-400/25 to-blue-500/5 text-sky-300",
  "from-violet-400/25 to-fuchsia-500/5 text-violet-300",
];

const levels: SkillLevel[] = ["Practical", "Familiar", "Learning"];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical skills"
          title={
            <span id="skills-title">
              What I can do, <span className="text-gradient">and how well I know it.</span>
            </span>
          }
          description="Each skill is marked by how I have used it. I would rather be specific about my level than overstate it."
        />

        {/* Legend */}
        <ul className="reveal mt-12 flex flex-wrap justify-center gap-3" aria-label="Skill level legend">
          {levels.map((lvl) => (
            <li key={lvl} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
              <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${skillLevels[lvl].tone}`}>{lvl}</span>
              <span className="text-xs text-slate-400">{skillLevels[lvl].description}</span>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <article
              key={cat.title}
              className="reveal spotlight glass group relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10"
              style={{ "--reveal-delay": `${(i % 3) * 110}ms` } as React.CSSProperties}
            >
              <div className="flex items-center gap-4">
                <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 ${accents[i % accents.length]}`}>
                  <Icon name={cat.icon} size={20} />
                </span>
                <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
              </div>
              <ul className="mt-6 space-y-2.5">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-3 text-sm text-slate-300">
                    <span>{item.name}</span>
                    <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium ${skillLevels[item.level].tone}`}>
                      {item.level}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
