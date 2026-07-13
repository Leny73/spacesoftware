import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-space-black/80 backdrop-blur-md border-space-border py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-1 focus:ring-neon-cyan focus:ring-offset-2 focus:ring-offset-space-black rounded px-1.5 py-0.5"
            aria-label="SpaceSoftware Home"
          >
            <div className="relative w-8 h-8 flex items-center justify-center border border-space-border bg-space-dark rounded group-hover:border-neon-cyan transition-colors">
              <Cpu className="w-4 h-4 text-neon-cyan group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute -inset-0.5 bg-neon-cyan/10 rounded blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-left">
              <span className="font-display font-bold tracking-tight text-lg text-white block">
                SpaceSoftware
              </span>
              <span className="font-mono text-[10px] tracking-widest text-slate-500 block -mt-1 group-hover:text-neon-cyan transition-colors">
                EST. 2026
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {["Products", "Enterprise Services", "Contact"].map((item) => {
              const id = item.toLowerCase().split(" ")[0];
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(id)}
                  className="font-display text-sm font-medium text-slate-400 hover:text-white transition-colors relative group py-2 focus:outline-none focus:text-neon-cyan"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-neon-cyan transition-all duration-300 group-hover:w-full" />
                </button>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-neon-cyan/30 bg-neon-cyan-glow text-neon-cyan hover:bg-neon-cyan/15 hover:border-neon-cyan text-xs font-mono font-medium tracking-wide uppercase transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-neon-cyan"
            >
              Get in Touch
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded border border-space-border text-slate-400 hover:text-white hover:bg-space-card transition-colors focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[65px] bg-space-black border-b border-space-border transition-all duration-300 ease-in-out origin-top ${
          isOpen ? "opacity-100 scale-y-100 h-auto py-6" : "opacity-0 scale-y-0 h-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-4">
          {["Products", "Enterprise Services", "Contact"].map((item) => {
            const id = item.toLowerCase().split(" ")[0];
            return (
              <button
                key={item}
                onClick={() => scrollToSection(id)}
                className="block w-full text-left py-2 px-3 font-display text-base font-medium text-slate-300 hover:text-white hover:bg-space-card transition-colors rounded border border-transparent hover:border-space-border"
              >
                {item}
              </button>
            );
          })}
          <div className="pt-4 border-t border-space-border">
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full flex items-center justify-center gap-2 py-3 bg-neon-cyan text-space-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-cyan-400 transition-colors"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
