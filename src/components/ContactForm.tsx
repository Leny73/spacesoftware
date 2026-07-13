import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Database, 
  Trash2, 
  User, 
  Mail, 
  Briefcase, 
  MessageSquare,
  Sparkles
} from "lucide-react";
import { ContactFormInput, LeadSubmission } from "../types";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    company: "",
    message: "",
    serviceInterest: "general"
  });

  const [errors, setErrors] = useState<Partial<ContactFormInput>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissions, setSubmissions] = useState<LeadSubmission[]>([]);
  const [showDashboard, setShowDashboard] = useState(false);

  // Load existing submissions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("spacesoftware_leads");
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse submissions history", e);
      }
    }
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormInput> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.company.trim()) {
      newErrors.company = "Company or Organization name is required";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message details are required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please provide a bit more context (minimum 10 characters)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on input
    if (errors[name as keyof ContactFormInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newLead: LeadSubmission = {
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
        ...formData,
        timestamp: new Date().toLocaleString()
      };

      const updated = [newLead, ...submissions];
      setSubmissions(updated);
      localStorage.setItem("spacesoftware_leads", JSON.stringify(updated));

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
        serviceInterest: "general"
      });

      // Reset success state after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1200);
  };

  const handleDeleteLead = (id: string) => {
    const filtered = submissions.filter((s) => s.id !== id);
    setSubmissions(filtered);
    localStorage.setItem("spacesoftware_leads", JSON.stringify(filtered));
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all lead submission records?")) {
      setSubmissions([]);
      localStorage.removeItem("spacesoftware_leads");
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-space-border relative bg-space-dark/20">
      <div className="absolute inset-0 space-grid-dense pointer-events-none opacity-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Copy & Info (5 cols) */}
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-neon-cyan/20 bg-neon-cyan-glow text-neon-cyan text-xs font-mono font-medium tracking-wider uppercase rounded-full mb-4">
              <Mail className="w-3.5 h-3.5" />
              Secure Channel
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
              Initiate System Integration.
            </h2>
            
            <p className="font-sans text-sm text-slate-300 leading-relaxed mb-8">
              We coordinate technical requirements with CTOs, principal engineers, and planetary researchers worldwide. Submit your parameters to coordinate a direct review.
            </p>

            {/* Direct Contact Channels */}
            <div className="space-y-4">
              <div className="p-4 border border-space-border bg-space-dark/80 rounded-sm">
                <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">Primary Secure Mail</p>
                <a 
                  href="mailto:lyuben.branzalov@spacesoftware.bg"
                  className="font-display text-sm font-semibold text-white hover:text-neon-cyan transition-colors mt-1 block"
                >
                  lyuben.branzalov@spacesoftware.bg
                </a>
              </div>

              <div className="p-4 border border-space-border bg-space-dark/80 rounded-sm">
                <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">Office Registry</p>
                <p className="font-display text-sm font-semibold text-white mt-1">
                  Sofia, Bulgaria (spacesoftware.bg)
                </p>
              </div>

              {submissions.length > 0 && (
                <button
                  onClick={() => setShowDashboard(!showDashboard)}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-space-border hover:border-neon-cyan/50 bg-space-dark text-[11px] font-mono text-slate-400 hover:text-white transition-colors"
                >
                  <Database className="w-3.5 h-3.5 text-neon-cyan" />
                  {showDashboard ? "Hide" : "Show"} Captured Leads ({submissions.length})
                </button>
              )}
            </div>
          </div>

          {/* Form Container (7 cols) */}
          <div className="lg:col-span-7">
            <div className="border border-space-border bg-space-card p-6 sm:p-8 rounded-sm shadow-xl relative overflow-hidden">
              
              {/* Success Banner Overlay */}
              {isSuccess && (
                <div className="absolute inset-0 bg-space-card/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-6 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">Transmission Dispatched</h3>
                  <p className="font-sans text-xs text-slate-400 max-w-sm leading-relaxed mb-6">
                    Your parameters have been securely stored and logged. Our astrophysics &amp; systems engineering leads will contact you shortly at your specified registry address.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-4 py-2 border border-space-border hover:border-neon-cyan/50 bg-space-dark text-[11px] font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    Send Another Transmission
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Dual column input */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Full Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Dr. Jordan Vance"
                        className={`w-full pl-9 pr-3 py-2 bg-space-dark border font-sans text-sm text-white focus:outline-none focus:ring-1 ${
                          errors.name 
                            ? "border-red-500/60 focus:ring-red-500" 
                            : "border-space-border focus:border-neon-cyan focus:ring-neon-cyan"
                        }`}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                    </div>
                    {errors.name && (
                      <p id="name-error" className="font-mono text-[10px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Email Address *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. j.vance@observatory.org"
                        className={`w-full pl-9 pr-3 py-2 bg-space-dark border font-sans text-sm text-white focus:outline-none focus:ring-1 ${
                          errors.email 
                            ? "border-red-500/60 focus:ring-red-500" 
                            : "border-space-border focus:border-neon-cyan focus:ring-neon-cyan"
                        }`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                    </div>
                    {errors.email && (
                      <p id="email-error" className="font-mono text-[10px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Company field */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="company" className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Company / Organization *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Briefcase className="w-3.5 h-3.5" />
                      </div>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Heliocentric Systems"
                        className={`w-full pl-9 pr-3 py-2 bg-space-dark border font-sans text-sm text-white focus:outline-none focus:ring-1 ${
                          errors.company 
                            ? "border-red-500/60 focus:ring-red-500" 
                            : "border-space-border focus:border-neon-cyan focus:ring-neon-cyan"
                        }`}
                        aria-invalid={!!errors.company}
                        aria-describedby={errors.company ? "company-error" : undefined}
                      />
                    </div>
                    {errors.company && (
                      <p id="company-error" className="font-mono text-[10px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Service Interest field */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="serviceInterest" className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Operational Focus
                    </label>
                    <select
                      id="serviceInterest"
                      name="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-space-dark border border-space-border font-sans text-sm text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan"
                    >
                      <option value="general">General Advisory &amp; Custom Software</option>
                      <option value="hydrosentry">HydroSentry Climate Monitoring</option>
                      <option value="melodia">Melodia.bg Generative Audio licensing</option>
                      <option value="infrastructure">Premium VPS Managed Infrastructure</option>
                    </select>
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                    Integration Parameters / Message *
                  </label>
                  <div className="relative">
                    <div className="absolute top-2.5 left-3 pointer-events-none text-slate-500">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Outline your tech stack constraints, SLA targets, or product specifications..."
                      className={`w-full pl-9 pr-3 py-2 bg-space-dark border font-sans text-sm text-white focus:outline-none focus:ring-1 ${
                        errors.message 
                          ? "border-red-500/60 focus:ring-red-500" 
                          : "border-space-border focus:border-neon-cyan focus:ring-neon-cyan"
                      }`}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                  </div>
                  {errors.message ? (
                    <p id="message-error" className="font-mono text-[10px] text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  ) : (
                    <p className="font-mono text-[9px] text-slate-500 mt-0.5">
                      Include any performance milestones, satellite regions, or traffic parameters.
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 border border-neon-cyan bg-neon-cyan text-space-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-transparent hover:text-neon-cyan transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-neon-cyan"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-space-black border-t-transparent rounded-full animate-spin" />
                      Broadcasting parameters...
                    </>
                  ) : (
                    <>
                      Transmit Parameters
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* Dynamic Admin Submissions Panel (Demonstrating Local Storage integration) */}
        {showDashboard && submissions.length > 0 && (
          <div className="mt-16 border border-space-border bg-space-card/80 p-6 rounded-sm text-left animate-fadeIn">
            <div className="flex items-center justify-between border-b border-space-border pb-4 mb-6">
              <div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Database className="w-4 h-4 text-neon-cyan" />
                  Local Captured Lead Registry
                </h3>
                <p className="font-sans text-xs text-slate-400 mt-1">
                  Local cache registry for coordinating inbound SpaceSoftware inquiries. Perfect for live-preview evaluation.
                </p>
              </div>
              
              <button
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-red-500/20 hover:border-red-500/50 bg-red-500/5 text-red-400 hover:text-red-300 font-mono text-[10px] uppercase tracking-wide transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Cache
              </button>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {submissions.map((lead) => (
                <div key={lead.id} className="p-4 border border-space-border bg-space-dark rounded-sm flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-2 flex-grow">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-white">{lead.name}</span>
                      <span className="font-mono text-[10px] text-slate-500">|</span>
                      <span className="font-mono text-xs text-neon-cyan">{lead.email}</span>
                      <span className="font-mono text-[10px] text-slate-500">|</span>
                      <span className="font-mono text-xs text-slate-300">{lead.company}</span>
                    </div>
                    
                    <p className="font-sans text-xs text-slate-300 leading-relaxed bg-space-card p-2.5 border border-space-border/40">
                      {lead.message}
                    </p>

                    <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500">
                      <span>INTEREST: <strong className="text-neon-violet font-normal uppercase">{lead.serviceInterest}</strong></span>
                      <span>SUBMITTED: {lead.timestamp}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteLead(lead.id)}
                    className="self-start md:self-center p-2 border border-space-border hover:border-red-500/30 text-slate-500 hover:text-red-400 transition-colors shrink-0"
                    aria-label="Delete transmission log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
