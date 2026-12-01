import { useState } from "react";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { faqs } from "../data/profile";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            eyebrow="FAQ"
            align="left"
            title={
              <span id="faq-title">
                Questions, <span className="text-gradient">answered.</span>
              </span>
            }
            description="Still curious? Send a message and I'll reply personally."
          />
          <a
            href="#contact"
            className="reveal mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
          >
            Ask something else
            <Icon name="arrowRight" size={16} />
          </a>
        </div>

        <ul className="space-y-3 lg:col-span-8">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <li
                key={item.q}
                className={`reveal rounded-2xl border transition-all duration-500 ${
                  isOpen ? "border-cyan-400/25 bg-white/[0.05]" : "border-white/[0.07] bg-white/[0.02] hover:border-white/15"
                }`}
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left"
                  >
                    <span className="text-base font-medium text-white sm:text-lg">{item.q}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen ? "rotate-45 border-cyan-400/40 bg-cyan-400/10 text-cyan-300" : "border-white/10 text-slate-400"
                      }`}
                      aria-hidden="true"
                    >
                      <Icon name="plus" size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-pretty leading-relaxed text-slate-400">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
