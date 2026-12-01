import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import { profile } from "../data/profile";

export default function CTA() {
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  // Opens the visitor's mail client with a pre-filled message (no backend required).
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Opportunity from ${form.company || form.name || "your website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputClass =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.08)]";
  const labelClass =
    "pointer-events-none absolute left-4 top-4 origin-left text-sm text-slate-500 transition-all duration-300 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-cyan-300 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75";

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal relative isolate overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#0b1430] via-[#0a1024] to-[#0a0f1f] p-8 shadow-2xl shadow-black/50 sm:p-14 lg:p-16">
          {/* Ambient layers */}
          <div className="absolute inset-0 -z-10 grid-bg opacity-60" aria-hidden="true" />
          <div className="animate-drift absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-cyan-500/25 blur-[110px]" aria-hidden="true" />
          <div className="animate-drift absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-indigo-600/25 blur-[110px] [animation-delay:-8s]" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_60%)]" aria-hidden="true" />

          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Open to entry-level opportunities
              </span>
              <h2 id="contact-title" className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Let's talk about <span className="text-gradient">your security team.</span>
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">
                If you're hiring for an entry-level SOC, security operations or cybersecurity role, I'd welcome the
                conversation. Tell me about the role or the team and I'll reply with my availability and next steps.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-white/[0.06]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                    <Icon name="mailOpen" size={20} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-500">Email</span>
                    <span className="block text-sm font-medium text-white">{profile.email}</span>
                  </span>
                </a>
                <div className="flex gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                  >
                    <Icon name="linkedin" size={18} /> LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                  >
                    <Icon name="github" size={18} /> GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-10 text-center animate-fade-up">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Icon name="check" size={30} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-white">Your email app is ready</h3>
                  <p className="mt-3 max-w-sm text-slate-400">
                    Send the pre-filled message to start the conversation. Thank you for reaching out.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-sm font-medium text-cyan-300 underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8" noValidate={false}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="relative">
                      <input id="name" name="name" required placeholder="Your name" value={form.name} onChange={update("name")} className={inputClass} autoComplete="name" />
                      <label htmlFor="name" className={labelClass}>Your name</label>
                    </div>
                    <div className="relative">
                      <input id="company" name="company" placeholder="Company" value={form.company} onChange={update("company")} className={inputClass} autoComplete="organization" />
                      <label htmlFor="company" className={labelClass}>Company</label>
                    </div>
                  </div>
                  <div className="relative mt-4">
                    <input id="email" name="email" type="email" required placeholder="Work email" value={form.email} onChange={update("email")} className={inputClass} autoComplete="email" />
                    <label htmlFor="email" className={labelClass}>Work email</label>
                  </div>
                  <div className="relative mt-4">
                    <textarea id="message" name="message" required rows={5} placeholder="How can I help?" value={form.message} onChange={update("message")} className={`${inputClass} resize-none`} />
                    <label htmlFor="message" className={labelClass}>How can I help?</label>
                  </div>
                  <button
                    type="submit"
                    className="btn-shine group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-400/40"
                  >
                    Send message
                    <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <p className="mt-4 text-center text-xs text-slate-500">Opens your email app with your message ready to send.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
