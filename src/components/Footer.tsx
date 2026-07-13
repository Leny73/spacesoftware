import { ArrowUp, Cpu, Globe, Mail } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-space-border bg-space-black relative py-12" aria-label="Footer">
      <div className="absolute inset-0 space-grid-dense pointer-events-none opacity-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Brand block (5 cols) */}
          <div className="md:col-span-5 text-left space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center border border-space-border bg-space-dark rounded">
                <Cpu className="w-3 h-3 text-neon-cyan" />
              </div>
              <span className="font-display font-bold tracking-tight text-base text-white">
                SpaceSoftware
              </span>
            </div>
            
            <p className="font-sans text-xs text-slate-400 max-w-sm leading-relaxed">
              Premium systems software, satellite telemetry processing engines, generative conversational audio models, and fully managed, high-performance edge infrastructure.
            </p>
          </div>

          {/* Quick links (3 cols) */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Sections</h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "Intro", id: "hero" },
                { label: "Core Products", id: "products" },
                { label: "Managed Stacks", id: "enterprise" },
                { label: "System Inquiry", id: "contact" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(link.id);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (4 cols) */}
          <div className="md:col-span-4 text-left">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Registry &amp; Correspondence</h4>
            <div className="space-y-2 text-xs">
              <p className="text-slate-400">
                SpaceSoftware Ltd. (spacesoftware.bg)
              </p>
              <div className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-neon-cyan" />
                <a href="mailto:lyuben.branzalov@spacesoftware.bg">
                  lyuben.branzalov@spacesoftware.bg
                </a>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-2">
                Sofia, Bulgaria | EST. 2026
              </p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-space-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-slate-500 text-center sm:text-left">
            &copy; {currentYear} SpaceSoftware Ltd. All rights reserved. Registered under Bulgaria jurisdiction.
          </p>
          
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-space-border hover:border-space-border-glow bg-space-dark text-slate-400 hover:text-white text-[10px] font-mono uppercase tracking-wider transition-all duration-200 focus:outline-none"
            aria-label="Scroll back to top of page"
          >
            Top of Orbit
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
