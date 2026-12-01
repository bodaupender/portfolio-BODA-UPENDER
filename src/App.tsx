import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Showcase from "./components/Showcase";
import Investigations from "./components/Investigations";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Roles from "./components/Roles";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { useReveal, useSpotlight } from "./hooks/useEffects";

export default function App() {
  useReveal();
  useSpotlight();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink font-sans text-slate-200 antialiased">
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <TrustBar />
        <About />
        <Journey />
        <Skills />
        <Showcase />
        <Investigations />
        <Experience />
        <Education />
        <Roles />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
