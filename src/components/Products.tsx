import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Award, 
  Satellite, 
  Waves, 
  Flame, 
  Music, 
  Sparkles, 
  Play, 
  Pause, 
  Volume2, 
  ListMusic,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  Compass
} from "lucide-react";

export default function Products() {
  // Melodia states
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState("Ambient Cinematic");
  const [promptText, setPromptText] = useState("Lofi track inspired by cosmic radiation backgrounds");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTrack, setGeneratedTrack] = useState<{ title: string; duration: string } | null>({
    title: "Cosmic Background Waves",
    duration: "2:45"
  });

  // Simulated playback timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleGenerateMusic = () => {
    if (!promptText.trim()) return;
    setIsGenerating(true);
    setIsPlaying(false);
    setPlaybackProgress(0);
    
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedTrack({
        title: promptText.slice(0, 30) + (promptText.length > 30 ? "..." : ""),
        duration: "3:12"
      });
      setIsPlaying(true);
    }, 2000);
  };

  // HydroSentry mock live data
  const [soilMoisture, setSoilMoisture] = useState([45, 47, 46, 52, 58, 62, 61]);
  const [floodRisk, setFloodRisk] = useState("Low");
  
  // Simulate slight fluctuation in satellite readings
  useEffect(() => {
    const timer = setInterval(() => {
      setSoilMoisture(prev => {
        const next = [...prev.slice(1)];
        const last = prev[prev.length - 1];
        const change = (Math.random() - 0.5) * 4;
        const newVal = Math.min(Math.max(Math.round(last + change), 20), 95);
        
        // Dynamic risk assessment based on last value
        if (newVal > 68) setFloodRisk("Elevated");
        else if (newVal > 80) setFloodRisk("High");
        else setFloodRisk("Low");

        return [...next, newVal];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="products" className="py-24 border-t border-space-border relative bg-space-dark/40">
      <div className="absolute inset-0 space-grid-dense pointer-events-none opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-neon-cyan/20 bg-neon-cyan-glow text-neon-cyan text-xs font-mono font-medium tracking-wider uppercase rounded-full mb-4">
            <Compass className="w-3.5 h-3.5" />
            Core Products
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            State-of-the-Art Digital Craft.
          </h2>
          <p className="font-sans text-base text-slate-400">
            A look into our proprietary software platforms, blending satellite earth observation AI models with commercial media audio generation pipelines.
          </p>
        </div>

        {/* Product Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* PRODUCT 1: HydroSentry */}
          <div className="border border-space-border bg-space-card/80 p-6 sm:p-8 flex flex-col h-full hover:border-neon-cyan/40 transition-all duration-300 relative group glow-cyan">
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-neon-cyan opacity-40 group-hover:opacity-100 transition-opacity" />
            
            {/* Header / Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-1.5 text-emerald-400 font-mono text-xs uppercase tracking-wider">
                <Satellite className="w-4 h-4" />
                Climate Tech Platform
              </div>
              
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 border border-amber-500/20 bg-amber-500/10 text-amber-400 font-mono text-[10px] uppercase tracking-wide">
                  <Award className="w-3 h-3" />
                  CASSINI WINNER
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 border border-neon-cyan/20 bg-neon-cyan-glow text-neon-cyan font-mono text-[10px] uppercase tracking-wide">
                  <Award className="w-3 h-3" />
                  PITCH2PITCH GOLD
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              HydroSentry <span className="text-slate-500 font-normal text-lg">/ Climate Intelligence</span>
            </h3>
            
            <p className="font-sans text-sm text-slate-300 leading-relaxed mb-6">
              An autonomous early-warning monitoring system utilizing ESA/NASA satellite telemetry combined with physics-informed neural networks to predict floods and mitigate catastrophic wildfires and droughts.
            </p>

            {/* Live Interactive Telemetry Preview */}
            <div className="bg-space-dark border border-space-border p-4 mb-6 rounded-sm">
              <div className="flex items-center justify-between border-b border-space-border pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping" />
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Sentinel-2 Telemetry Feed</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 bg-space-card border border-space-border text-slate-300 rounded">
                  Status: <span className="text-emerald-400">SYNCED</span>
                </div>
              </div>

              {/* Soil Moisture Chart Simulation */}
              <div className="h-28 flex items-end gap-1 px-2 relative mb-3 border-b border-space-border/50 pb-2">
                {soilMoisture.map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center group/bar">
                    {/* Tooltip */}
                    <span className="opacity-0 group-hover/bar:opacity-100 absolute -top-5 text-[10px] font-mono text-neon-cyan bg-space-card px-1 border border-space-border transition-opacity">
                      {val}%
                    </span>
                    {/* The bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-neon-cyan/15 to-neon-cyan/70 border-t border-neon-cyan transition-all duration-500"
                      style={{ height: `${val}%` }}
                    />
                    <span className="font-mono text-[8px] text-slate-500 mt-1">T-{6-idx}h</span>
                  </div>
                ))}
              </div>

              {/* Status Indicators */}
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="p-2 border border-space-border/60 bg-space-card/50 rounded-sm">
                  <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Predictive Soil Index</p>
                  <p className="font-display text-sm font-semibold text-white">{soilMoisture[soilMoisture.length - 1]}% Moisture</p>
                </div>
                <div className="p-2 border border-space-border/60 bg-space-card/50 rounded-sm">
                  <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Neural Flood Risk</p>
                  <p className="font-display text-sm font-semibold text-white flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${floodRisk === "Low" ? "bg-emerald-400" : "bg-amber-400"}`} />
                    {floodRisk}
                  </p>
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-3 mb-8 flex-grow">
              {[
                "Autonomous radar-altimetry and optical satellite integration",
                "Physics-Informed Neural Network (PINN) hydrological modeling",
                "Sub-kilometer hyper-local moisture indices for forestry authorities",
                "98.4% accuracy in predicting seasonal flooding events 72 hours in advance"
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Action / Tech */}
            <div className="pt-6 border-t border-space-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                <span>TECH:</span>
                <span className="text-slate-300">PyTorch, Earth Engine, Rust, WASM</span>
              </div>
              <button 
                onClick={() => {
                  const contactSec = document.getElementById("contact");
                  if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 focus:outline-none focus:text-neon-cyan group"
              >
                Inquire Solutions
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* PRODUCT 2: Melodia.bg */}
          <div className="border border-space-border bg-space-card/80 p-6 sm:p-8 flex flex-col h-full hover:border-neon-violet/40 transition-all duration-300 relative group glow-violet">
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-neon-violet opacity-40 group-hover:opacity-100 transition-opacity" />
            
            {/* Header / Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-1.5 text-neon-violet font-mono text-xs uppercase tracking-wider">
                <Music className="w-4 h-4" />
                Audio Generative AI
              </div>
              
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 border border-neon-violet/20 bg-neon-violet-glow text-neon-violet font-mono text-[10px] uppercase tracking-wide">
                <Sparkles className="w-3 h-3 text-neon-violet" />
                MONETIZED PRODUCT
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Melodia.bg <span className="text-slate-500 font-normal text-lg">/ Conversational Audio</span>
            </h3>
            
            <p className="font-sans text-sm text-slate-300 leading-relaxed mb-6">
              A fully automated generative audio assistant transforming natural language prompts into fully produced custom tracks, designed to empower content creators and indie filmmakers with licensing-ready audio.
            </p>

            {/* Interactive Music Sandbox */}
            <div className="bg-space-dark border border-space-border p-4 mb-6 rounded-sm">
              <div className="flex items-center justify-between border-b border-space-border pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <ListMusic className="w-4 h-4 text-neon-violet" />
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Prompt Playground</span>
                </div>
                <span className="font-mono text-[8px] text-slate-500">CLIENT SIDE PREVIEW</span>
              </div>

              {/* Prompt Controls */}
              <div className="space-y-3 mb-4">
                <input
                  type="text"
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  className="w-full px-3 py-2 bg-space-card border border-space-border font-sans text-xs text-white focus:outline-none focus:border-neon-violet"
                  placeholder="Describe your track vibe..."
                  disabled={isGenerating}
                />
                
                {/* Genres */}
                <div className="flex flex-wrap gap-1.5">
                  {["Ambient Cinematic", "Cyberpunk Industrial", "Space Lofi"].map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGenre(g)}
                      className={`px-2 py-0.5 text-[10px] font-mono border transition-all ${
                        selectedGenre === g
                          ? "border-neon-violet/50 bg-neon-violet/10 text-neon-violet"
                          : "border-space-border bg-space-card text-slate-400 hover:text-slate-200"
                      }`}
                      disabled={isGenerating}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Track player UI */}
              <div className="flex items-center gap-3 bg-space-card/80 p-3 border border-space-border/60">
                <button
                  onClick={() => generatedTrack && setIsPlaying(!isPlaying)}
                  disabled={isGenerating}
                  className="w-10 h-10 rounded-full border border-neon-violet/30 bg-neon-violet-glow text-neon-violet flex items-center justify-center hover:bg-neon-violet hover:text-white transition-all duration-200 shrink-0 focus:outline-none"
                  aria-label={isPlaying ? "Pause track" : "Play track"}
                >
                  {isGenerating ? (
                    <div className="w-4 h-4 border-2 border-neon-violet border-t-transparent rounded-full animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="flex-grow min-w-0">
                  <p className="font-display text-xs font-semibold text-white truncate">
                    {isGenerating ? "Synthesizing stems..." : generatedTrack ? generatedTrack.title : "Ready to Generate"}
                  </p>
                  <p className="font-mono text-[9px] text-slate-500 mt-0.5">
                    {isGenerating ? "Processing models" : `Vibe: ${selectedGenre}`}
                  </p>
                  {/* Fake wave progress */}
                  <div className="w-full bg-space-dark h-1 mt-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-neon-violet h-full transition-all duration-300"
                      style={{ width: `${playbackProgress}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateMusic}
                  disabled={isGenerating}
                  className="px-3 py-1.5 border border-space-border hover:border-neon-violet bg-space-dark text-slate-300 hover:text-white font-mono text-[10px] uppercase tracking-wider transition-colors shrink-0"
                >
                  {isGenerating ? "Synthesizing..." : "Generate"}
                </button>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-3 mb-8 flex-grow">
              {[
                "Instant generative vocal, percussion, and synth alignment layers",
                "Advanced MIDI semantic token-mapping transformer pipeline",
                "Integrated secure e-commerce, licensing, and payment handling in Bulgaria",
                "Robust automated stem delivery rendering tracks in standard high-fidelity formats"
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-neon-violet shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Action / Tech */}
            <div className="pt-6 border-t border-space-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                <span>TECH:</span>
                <span className="text-slate-300">TensorFlow, Node, Web Audio API, C++</span>
              </div>
              <a 
                href="https://melodia.bg" 
                target="_blank" 
                rel="noreferrer"
                className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 group focus:outline-none focus:text-neon-violet"
              >
                Visit melodia.bg
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
