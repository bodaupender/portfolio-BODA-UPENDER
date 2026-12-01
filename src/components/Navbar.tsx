import { useEffect, useState } from "react";
import Icon from "./Icon";
import { navLinks, profile } from "../data/profile";
import { useScrollProgress, useScrolled } from "../hooks/useEffects";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(12);
  const progress = useScrollProgress();

  // Close the mobile menu with Escape and lock body scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-500 sm:px-6 lg:px-8`}
      >
        <nav
          aria-label="Primary"
          className={`glass flex w-full items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "bg-ink/70 shadow-2xl shadow-black/40" : "bg-white/[0.02]"
          }`}
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="UPENDER home">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 shadow-lg shadow-cyan-500/20 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
              <Icon name="shield" size={18} className="text-white" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.2em] text-white">{profile.name}</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-slate-400">
                Security Portfolio
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link-underline rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`mailto:${profile.email}`}
              className="btn-shine group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-400/30"
            >
              Contact me
              <Icon
                name="arrowRight"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <Icon name={open ? "x" : "menu"} size={20} />
          </button>
        </nav>
      </div>

      {/* Scroll progress indicator */}
      <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-0 z-40 transition-all duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-ink/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
        <div
          className={`glass absolute inset-x-4 top-24 rounded-3xl p-6 transition-all duration-500 ${
            open ? "translate-y-0 scale-100" : "-translate-y-4 scale-95"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                  <Icon name="arrowRight" size={16} className="text-slate-500" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="btn-shine mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Contact me
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
