import { motion } from "motion/react";
import { ArrowDown, Cpu, Globe, Rocket, ShieldCheck } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden space-grid"
      aria-label="Introduction"
    >
      {/* Decorative Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-space-black via-transparent to-space-black pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-neon-violet/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        
        {/* Founder Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 border border-space-border bg-space-dark/80 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
          <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-slate-300">
            Founded by a Senior Software Engineer &amp; Astrophysicist
          </span>
        </motion.div>

        {/* Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Engineering Software for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-violet">
            Earth and Orbit.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl mx-auto font-sans text-base sm:text-lg text-slate-400 leading-relaxed mb-10"
        >
          We build autonomous AI pipelines, earth observation tools, and scalable digital infrastructure. From satellite telemetry processing to web scale audio generative systems.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={() => scrollToSection("products")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-neon-cyan bg-neon-cyan text-space-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-transparent hover:text-neon-cyan transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-cyan"
          >
            Explore Climate Tech &amp; AI
            <Rocket className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => scrollToSection("enterprise")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-space-border bg-space-dark text-slate-300 font-mono text-xs font-semibold uppercase tracking-wider hover:border-neon-violet hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-violet"
          >
            Enterprise Services
            <Cpu className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Highlights Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t border-space-border/60 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="p-2 border border-space-border bg-space-dark rounded text-neon-cyan">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">Earth Obs</p>
              <p className="font-display text-sm font-semibold text-white">Satellite Telemetry</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="p-2 border border-space-border bg-space-dark rounded text-neon-violet">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">Intelligence</p>
              <p className="font-display text-sm font-semibold text-white">Autonomous AI Pipelines</p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1 flex items-center gap-3 text-left justify-center md:justify-start">
            <div className="p-2 border border-space-border bg-space-dark rounded text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">Infrastructure</p>
              <p className="font-display text-sm font-semibold text-white">Coolify VPS Orchestration</p>
            </div>
          </div>
        </motion.div>

        {/* Down indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <button
            onClick={() => scrollToSection("products")}
            className="text-slate-500 hover:text-neon-cyan transition-colors"
            aria-label="Scroll down to products"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
