import { useState } from "react";
import { 
  Cpu, 
  Layers, 
  Mail, 
  Activity, 
  Check, 
  ArrowRight,
  TrendingUp,
  Server,
  CloudLightning,
  ShieldAlert
} from "lucide-react";

export default function EnterpriseServices() {
  // Calculator states
  const [vpsSize, setVpsSize] = useState<"standard" | "pro" | "dedicated">("standard");

  const vpsSpecs = {
    standard: {
      cpu: "2 vCPU AMD",
      ram: "4 GB DDR5",
      nvme: "80 GB SSD",
      traffic: "4 TB / mo",
      capacity: "Up to 50,000 visitors/mo",
      price: "€45 / mo",
      competitorPrice: "€120 / mo"
    },
    pro: {
      cpu: "4 vCPU AMD",
      ram: "8 GB DDR5",
      nvme: "160 GB SSD",
      traffic: "8 TB / mo",
      capacity: "Up to 150,000 visitors/mo",
      price: "€85 / mo",
      competitorPrice: "€260 / mo"
    },
    dedicated: {
      cpu: "8 vCPU AMD",
      ram: "16 GB DDR5",
      nvme: "320 GB SSD",
      traffic: "Unlimited",
      capacity: "High load API / WebApp apps",
      price: "€160 / mo",
      competitorPrice: "€480 / mo"
    }
  };

  const handleBookInquiry = () => {
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
      // Pre-fill interest or focus message (conceptually handled)
      const selectElem = document.getElementById("serviceInterest") as HTMLSelectElement | null;
      if (selectElem) {
        selectElem.value = "infrastructure";
      }
    }
  };

  return (
    <section id="enterprise" className="py-24 border-t border-space-border relative">
      <div className="absolute inset-0 space-grid pointer-events-none opacity-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-neon-violet/20 bg-neon-violet-glow text-neon-violet text-xs font-mono font-medium tracking-wider uppercase rounded-full mb-4">
            <Server className="w-3.5 h-3.5" />
            Infrastructure
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Premium Managed Infrastructure.
          </h2>
          <p className="font-sans text-base text-slate-400">
            Engineered for elite performance and total resilience. We design and host secure cloud stacks so you can bypass the maintenance overhead of AWS/GCP and focus purely on your product.
          </p>
        </div>

        {/* Feature Grid & Cost Calculator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Services Checklist column (6 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 border border-space-border bg-space-card/40 rounded-sm">
                <div className="w-10 h-10 border border-space-border bg-space-dark/80 text-neon-cyan flex items-center justify-center rounded mb-4">
                  <CloudLightning className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-semibold text-white mb-2">High-Performance WordPress</h4>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Blazing fast global response times. Configured with Redis object caching, Cloudflare Edge optimization, and container-level isolated resources.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 border border-space-border bg-space-card/40 rounded-sm">
                <div className="w-10 h-10 border border-space-border bg-space-dark/80 text-neon-violet flex items-center justify-center rounded mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-semibold text-white mb-2">Secure Enterprise Mail</h4>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Anti-spam filtering, dedicated DKIM/SPF/DMARC server setups, and secure TLS configurations to ensure flawless, private, and high-deliverability communications.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 border border-space-border bg-space-card/40 rounded-sm">
                <div className="w-10 h-10 border border-space-border bg-space-dark/80 text-white flex items-center justify-center rounded mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-semibold text-white mb-2">Coolify Edge Orchestration</h4>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Self-hosted VPS orchestration utilizing container technology. Direct continuous deployments from GitHub, with simple web dashboard analytics.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="p-6 border border-space-border bg-space-card/40 rounded-sm">
                <div className="w-10 h-10 border border-space-border bg-space-dark/80 text-emerald-400 flex items-center justify-center rounded mb-4">
                  <Activity className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-semibold text-white mb-2">99.9% Uptime &amp; SLA</h4>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Proactive round-the-clock monitoring, automated cloud backups, daily security patches, and instant failover configs to maintain peak reliability.
                </p>
              </div>

            </div>

            {/* Quote of Assurance */}
            <div className="p-6 border-l-2 border-neon-cyan bg-space-dark/60 rounded-r-sm">
              <p className="font-sans text-sm text-slate-300 italic">
                "As an astrophysicist, I construct digital environments with the exact same precision model required for mathematical star clustering simulations. We don't tolerate downtime."
              </p>
              <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-3">
                — Co-Founder &amp; Principal Architect, SpaceSoftware Ltd.
              </p>
            </div>
          </div>

          {/* VPS Savings Calculator Card (5 cols) */}
          <div className="lg:col-span-5 border border-space-border bg-space-card p-6 sm:p-8 flex flex-col justify-between hover:border-space-border-glow transition-colors relative">
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-4.5 h-4.5 text-neon-cyan" />
                  VPS Sizing &amp; Pricing
                </h3>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  99.9% SLA
                </span>
              </div>

              <p className="font-sans text-xs text-slate-400 mb-6">
                Compare dedicated nodes managed directly on Coolify against average hyperscaler maintenance costs. Select a model:
              </p>

              {/* VPS Selector Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {(["standard", "pro", "dedicated"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setVpsSize(size)}
                    className={`py-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-wider border transition-all ${
                      vpsSize === size
                        ? "border-neon-cyan bg-neon-cyan-glow text-neon-cyan"
                        : "border-space-border bg-space-dark text-slate-400 hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-3.5 bg-space-dark p-4 border border-space-border rounded-sm mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Node Processor:</span>
                  <span className="font-mono font-medium text-slate-200">{vpsSpecs[vpsSize].cpu}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Dedicated RAM:</span>
                  <span className="font-mono font-medium text-slate-200">{vpsSpecs[vpsSize].ram}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Fast NVMe Storage:</span>
                  <span className="font-mono font-medium text-slate-200">{vpsSpecs[vpsSize].nvme}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Traffic Allocation:</span>
                  <span className="font-mono font-medium text-slate-200">{vpsSpecs[vpsSize].traffic}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-space-border/60 pt-3">
                  <span className="text-slate-500">Host Capacity:</span>
                  <span className="font-display font-medium text-neon-cyan">{vpsSpecs[vpsSize].capacity}</span>
                </div>
              </div>

              {/* Cost Savings visual */}
              <div className="bg-emerald-500/5 border border-emerald-500/20 p-3.5 rounded-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span className="font-mono text-[10px] uppercase tracking-wider">Hyperscaler Cost Avoidance</span>
                </div>
                <div className="text-right">
                  <span className="line-through text-slate-500 text-xs block">{vpsSpecs[vpsSize].competitorPrice}</span>
                  <span className="font-display text-sm font-bold text-emerald-400 block">{vpsSpecs[vpsSize].price}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleBookInquiry}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 py-3 bg-neon-cyan text-space-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-cyan-400 transition-colors focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            >
              Inquire Managed Node
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
